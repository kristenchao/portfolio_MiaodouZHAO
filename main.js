const sourcePages = (report, pages) => pages.map(page => ({
 file: 'archive-'+report+'-p'+String(page).padStart(2,'0')+'.jpg',
 caption: '部分页面信息已做模糊处理'
}))
const suppliedImages = (prefix, captions) => captions.map((caption,index) => ({
 file: prefix+'-'+String(index+1).padStart(2,'0')+'.webp',
 caption
}))
const docs = [
 ['营销分析',[
  ['三国：冰河时代', sourcePages('ice-three-kingdoms',[9])],
  ['生存 33 天 × 成龙', sourcePages('jackie-chan',[8])],
  ['体育赛事市场热度', sourcePages('sports-market',[3,4,8])],
  ['三国：天下归心', sourcePages('three-kingdoms',[2])],
  ['盛世天下 · 女帝篇', sourcePages('empress',[4,7,10])]
 ]],
 ['产品策划与数据模拟',[
  ['观夏 · 一壳四季', sourcePages('to-summer',[4,6,8,12,14,15,19,20,21,22,23,26,29,30,31,32,33,34,35,36,37])]
 ]],
 ['代言人分析',[
  ['三国：冰河时代 × 宋轶、王成思', sourcePages('ice-three-kingdoms',[6,7])],
  ['生存 33 天 × 成龙', sourcePages('jackie-chan',[7])],
  ['三国：天下归心 · 代言矩阵', sourcePages('three-kingdoms',[7,14])],
  ['梦境护卫队 × 付航', sourcePages('dream-guard',[5])]
 ]],
 ['Social Listening',[
  ['无尽冬日 × 影视飓风', sourcePages('whiteout-media',[4,5,8,10,12,14,15,16])]
 ]],
 ['机制拆解',[
  ['无尽冬日 · 游戏体验', suppliedImages('whiteout-mechanism',[
   '题材与开场','题材与玩法对比','4X 玩法权重','新手引导路径',
   '活动排期与筛选漏斗','联盟与社交机制','社交事件与消费','洞察提炼'
  ])]
 ]],
 ['素材拆解',[
  ['2026 H1 · 游戏市场报告', suppliedImages('market-h1',[
   '全球赛道','美国赛道','日本赛道','新晋产品','副玩法收入',
   'Solitaire 产品','Solitaire 素材','Block 素材'
  ])],
  ['三国：冰河时代', sourcePages('ice-three-kingdoms',[23,26])],
  ['生存 33 天 × 成龙', sourcePages('jackie-chan',[11,12])],
  ['三国：天下归心', sourcePages('three-kingdoms',[8])],
  ['梦境护卫队 · 创意结构', sourcePages('dream-guard',[19])]
 ]],
 ['投放策略',[
  ['三国：冰河时代', sourcePages('ice-three-kingdoms',[21,22])],
  ['生存 33 天 × 成龙', sourcePages('jackie-chan',[13,14])],
  ['梦境护卫队 · 投放趋势', sourcePages('dream-guard',[15,16,18])]
 ]]
]
const T=THREE,$=q=>document.querySelector(q),canvas=$('#scene'),scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.08,90)
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const {PI,sin,cos,abs,max,min,pow}=Math,V=(...a)=>new T.Vector3(...a),clamp=x=>min(1,max(0,x)),mix=(a,b,x)=>a+(b-a)*x,sm=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)},bell=(x,a,b)=>1-sm(a,b,abs(x))
let seed=73;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function group(parent=scene){let g=new T.Group();parent.add(g);return g}
function tex(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function sheet(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
let pulp=sheet(512,512),pen=pulp.getContext('2d'),px=pen.createImageData(512,512)
for(let i=0;i<px.data.length;i+=4){let v=205+rand()*50;px.data.set([v,v,v,255],i)}
pen.putImageData(px,0,0);$('#grain').style.backgroundImage='url('+pulp.toDataURL()+')'
for(let i=0;i<12000;i++){let x=rand()*512,y=rand()*512;pen.strokeStyle=rand()<.5?'#fff4':'#7052301a';pen.lineWidth=.5;pen.beginPath();pen.moveTo(x,y);pen.lineTo(x+rand()*16-8,y+rand()*8-4);pen.stroke()}
$('#sky').style.setProperty('--paper-fibre','url('+pulp.toDataURL()+')')
let paperTex=tex(pulp);paperTex.wrapS=paperTex.wrapT=T.RepeatWrapping
function stock(col,extra={}){return new T.MeshStandardMaterial({color:col,side:T.DoubleSide,map:paperTex,bumpMap:paperTex,bumpScale:.012,roughness:.97,...extra})}
const ivory=stock(0xfff9ed),pearl=stock(0xfffefa),bone=stock(0xe9e2d7),grey=stock(0xbeb7ae)
const orangeFold=stock(0xd37b25),orangeCrease=stock(0xb46620)
const ambient=new T.HemisphereLight(0xfffcf6,0xd6c9c2,.88),key=new T.SpotLight(0xfff8eb,165,30,.64,.85,2),rim=new T.DirectionalLight(0xeeeaff,1.22)
key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.00028;key.shadow.normalBias=.014;key.shadow.camera.near=1;key.shadow.camera.far=26
rim.position.set(-4,4,-6);scene.add(ambient,key,key.target,rim)
scene.fog=new T.FogExp2(0x383638,.039)
function mesh(g,geo,m,cast=true){let o=new T.Mesh(geo,m);o.castShadow=cast;o.receiveShadow=true;g.add(o);return o}
function geo(pos,uv){let b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(pos,3));b.setAttribute('uv',new T.Float32BufferAttribute(uv,2));b.computeVertexNormals();return b}
function facet(g,m,...pts){let p=[],u=[];for(let i=1;i<pts.length-1;i++)for(let a of [pts[0],pts[i],pts[i+1]]){p.push(...a);u.push((a[0]+a[2]*.47)*.6,a[1]*.65+a[2]*.45)}return mesh(g,geo(p,u),m)}
// One sheet runs from the landing to the door. Its broad creases catch light.
const sea=group()
const groundGeometry=new T.PlaneGeometry(110,106,18,28)
groundGeometry.rotateX(-PI/2)
const groundPosition=groundGeometry.attributes.position
const groundUV=groundGeometry.attributes.uv
for(let i=0;i<groundPosition.count;i++){
 const x=groundPosition.getX(i),z=groundPosition.getZ(i)
 const edge=sm(1.7,9,abs(x))
 groundPosition.setY(i,0*edge*(.19*sin(x*.81+z*.16)+.12*abs(sin(x*.75-z*.29))))
 groundUV.setXY(i,(x+17)*.32,(z+26)*.32)
}
groundGeometry.computeVertexNormals()
const ground=mesh(sea,groundGeometry,stock(0xbfb6a9),false)
ground.position.set(0,0,-15)
// The paint is drawn once in pond space. Waves move the wet surface over it.
function pondPainting(){
 const width=1024,height=640,picture=sheet(width,height),brush=picture.getContext('2d')
 const paint=['#305c70','#3f7575','#538980','#7ba58a','#637c9f','#8c84a5','#a4a1b1','#92aaa1','#b7abc1','#c3b79c']
 let state=9037
 const sample=()=>{state=state*16807%2147483647;return state/2147483647}
 brush.fillStyle='#6f8999';brush.fillRect(0,0,width,height)
 // Wrap strokes at the edges so moving reflections cannot reveal a tile seam.
 function wrapped(x,y,w,h,stroke){
  for(const dx of [0,...(x-w<0?[width]:x+w>width?[-width]:[])]){
   for(const dy of [0,...(y-h<0?[height]:y+h>height?[-height]:[])])stroke(x+dx,y+dy)
  }
 }
 for(let i=0;i<46;i++){
  const x=sample()*width,y=sample()*height,rx=90+sample()*170,ry=28+sample()*82
  const color=paint[Math.floor(sample()*paint.length)]
  wrapped(x,y,rx,ry,(a,b)=>{
   brush.save();brush.translate(a,b);brush.scale(rx,ry)
   const glaze=brush.createRadialGradient(0,0,.1,0,0,1)
   glaze.addColorStop(0,color+'bb');glaze.addColorStop(1,color+'00')
   brush.fillStyle=glaze;brush.fillRect(-1,-1,2,2);brush.restore()
  })
 }
 for(let i=0;i<1430;i++){
  const x=sample()*width,y=sample()*height,w=12+sample()**1.35*88,h=4+sample()**1.2*26
  const tone=sin(x/width*2*PI+y/height*2*PI)+sin(y/height*4*PI-x/width*2*PI)
  const color=paint[min(paint.length-1,Math.floor(sample()*8+max(0,tone)))]
  const tilt=(sample()-.5)*.28,jag=sample()
  const opacity=.16+sample()*.33
  brush.fillStyle=color;brush.globalAlpha=opacity
  wrapped(x,y,w,h+w*.18,(a,b)=>{
   brush.save();brush.translate(a,b);brush.rotate(tilt)
   brush.beginPath();brush.moveTo(-w*.49,h*.19)
   brush.quadraticCurveTo(-w*.48,-h*.42,-w*.25,-h*.38)
   brush.bezierCurveTo(-w*.06,-h*.69,w*.39,-h*.37,w*.5,-h*.13)
   brush.lineTo(w*(.35+.13*jag),h*.2)
   brush.bezierCurveTo(w*.21,h*.55,-w*.26,h*.28,-w*.48,h*.46)
   brush.closePath();brush.fill()
   if(i%3===0){
    brush.globalAlpha=opacity*.37;brush.strokeStyle='#ede1cb';brush.lineWidth=.85
    brush.beginPath();brush.moveTo(-w*.34,-h*.23);brush.bezierCurveTo(-w*.11,-h*.52,w*.19,-h*.31,w*.32,-h*.23);brush.stroke()
   }
   brush.restore()
  })
 }
 brush.globalAlpha=.045;brush.drawImage(pulp,0,0,width,height)
 const texture=tex(picture)
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.anisotropy=4
 return texture
}
const pondPaint=pondPainting()

// Low, notched leaves sit just above the pond and recede before the paper flowers.
const lilyPads=group(sea),lilies=[]
const lilyPositions=[[-3.12,6.9,.56,.4],[2.75,8.06,.72,2.6],[3.1,5.1,.43,1.2],[-2.6,9.1,.62,4.1],[-5.8,-6.8,.63,5.2],[6.7,-4.6,.63,2.9],[-5.2,-8.6,.37,.8]]
const lilyColors=[0x788c58,0x6d8960,0x638373,0x77905c,0x648d77,0x7c905d,0x89977b]
const bladePaper=sheet(256,256),veins=bladePaper.getContext('2d')
veins.drawImage(pulp,0,0,256,256)
for(let i=0;i<20;i++){
 const a=i*2*PI/20,r=118+12*sin(i*4)
 veins.beginPath();veins.moveTo(131,128)
 veins.quadraticCurveTo(131+cos(a-.17)*r*.48,128+sin(a-.17)*r*.48,131+cos(a)*r,128+sin(a)*r)
 veins.lineWidth=i%3===0?1.8:.85;veins.strokeStyle=i%3===0?'#fce9a699':'#5c704e49';veins.stroke()
}
const bladeTexture=tex(bladePaper)
lilyPositions.forEach(([x,z,radius,angle],index)=>{
 const vertices=[],colors=[],uv=[],tone=new T.Color(lilyColors[index]),segments=38
 const edge=step=>{
  const a=.16+step/segments*(2*PI-.34)
  const r=radius*(1+.035*sin(a*9+index)+.02*cos(a*16))
  return [cos(a)*r,.013+.021*sin(a*3+index),sin(a)*r*.83]
 }
 for(let i=0;i<segments;i++){
  const points=[[.035,-.014,0],edge(i+1),edge(i)]
  for(let j=0;j<3;j++){
   const p=points[j],dye=tone.clone().multiplyScalar(j===0?.84:1.06+.13*sin((i+j)*.79+index))
   vertices.push(...p);colors.push(dye.r,dye.g,dye.b)
   uv.push(p[0]/radius*.49+.5,p[2]/radius*.49+.5)
  }
 }
 const geometry=geo(vertices,uv)
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const material=stock(0xffffff,{map:bladeTexture,vertexColors:true,transparent:true,depthWrite:false,bumpScale:.009})
 const pad=mesh(lilyPads,geometry,material,false)
 pad.position.set(x,.035,z);pad.rotation.y=angle
 lilies.push({pad,x})
})
// A half-resolution planar reflection, distorted by waves in pond space.
const pondRT=new T.WebGLRenderTarget(768,512),mirror=camera.clone(),reflectVP=new T.Matrix4()
const drops=Array.from({length:10},()=>new T.Vector4(0,0,-100,0)),surface=new T.Plane(V(0,1,0),.76),touchRay=new T.Raycaster(),contact=V()
let lastDrop=-1,dropIndex=0,mirrorTick=0
const lakeTime={value:0},waterAlpha={value:1}
ground.material=stock(0x9cbac0,{roughness:.24,bumpScale:0,transparent:true})
ground.renderOrder=-1
ground.material.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{reflectVP:{value:reflectVP},pond:{value:pondRT.texture},pondPaint:{value:pondPaint},drops:{value:drops},lakeTime,waterAlpha})
 s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n wp=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='uniform mat4 reflectVP;uniform sampler2D pond,pondPaint;uniform vec4 drops[10];uniform float lakeTime,waterAlpha;varying vec3 wp;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 p=wp.xz;float t=lakeTime;
 vec2 drift=vec2(sin(p.y*.59+p.x*.25-t*.37),cos(p.x*.41-p.y*.82+t*.46));
 vec2 wake=vec2(0.);
 float waveLight=0.;
 for(int i=0;i<10;i++){
  vec2 v=p-drops[i].xy;float age=t-drops[i].z;
  float r=length(v),w=r-age*1.53;
  float amp=exp(-6.5*w*w-age*1.03)*smoothstep(0.,.12,age)*drops[i].w;
  wake+=v/(.09+r)*cos(w*12.)*amp;
  waveLight+=sin(w*12.)*amp;
 }
 vec2 paintUV=p*vec2(.039,.037)+drift*.003+wake*.026;
 vec3 pigment=texture2D(pondPaint,paintUV).rgb;
 pigment=mix(vec3(dot(pigment,vec3(.2126,.7152,.0722))),pigment,1.16);
 vec4 clipP=reflectVP*vec4(wp,1.);
 vec2 coord=.5+.5*clipP.xy/clipP.w+drift*.003+wake*.015;
 vec4 reflection=texture2D(pond,clamp(coord,.001,.999));
 vec3 viewDir=normalize(cameraPosition-wp);
 float grazing=pow(1.-max(viewDir.y,0.),2.4);
 float clearing=exp(-pow((p.x-2.4-p.y*.13)*.21,2.));
 vec3 lake=mix(pigment*.86,vec3(.49,.49,.47)+pigment*.33,.15*clearing+.17*grazing);
 lake=mix(lake,reflection.rgb,(.16+.16*grazing)*reflection.a);
 lake+=vec3(.52,.59,.60)*clamp(waveLight,-.26,.51)*.31;
 outgoingLight=mix(vec3(.85,.71,.65),lake,waterAlpha);
 diffuseColor.a=mix(1.,1.-smoothstep(29.,61.,length(cameraPosition-wp)),waterAlpha);
 #include <opaque_fragment>`)
}
function ripple(e,strong){
 if(progress>3.42||modal||reduced||(!strong&&clock-lastDrop<.092))return
 touchRay.setFromCamera(new T.Vector2(e.clientX/W*2-1,1-e.clientY/H*2),camera)
 if(!touchRay.ray.intersectPlane(surface,contact)||contact.distanceTo(camera.position)>42)return
 drops[dropIndex++%10].set(contact.x,contact.z,clock,strong?1.65:.72);lastDrop=clock
}
addEventListener('pointermove',e=>ripple(e,false));addEventListener('pointerdown',e=>ripple(e,true))
function pondPass(x){
 waterAlpha.value=1-sm(3.08,3.65,x);lakeTime.value=clock
 if(!waterAlpha.value||mirrorTick++%2&&abs(goal-progress)<.003)return
 mirror.copy(camera);mirror.position.y=-1.52-camera.position.y
 let forward=camera.getWorldDirection(V());forward.y*=-1
 mirror.up.set(0,1,0).applyQuaternion(camera.quaternion);mirror.up.y*=-1
 mirror.lookAt(forward.add(mirror.position));mirror.updateMatrixWorld()
 reflectVP.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 sea.visible=false;renderer.shadowMap.autoUpdate=false
 renderer.setRenderTarget(pondRT);renderer.render(scene,mirror);renderer.setRenderTarget(null)
 renderer.shadowMap.autoUpdate=true;sea.visible=true
}

let dustP=[];for(let i=0;i<260;i++)dustP.push(rand()*21-10,rand()*10,rand()*56-50)
let dustG=new T.BufferGeometry();dustG.setAttribute('position',new T.Float32BufferAttribute(dustP,3));let dust=new T.Points(dustG,new T.PointsMaterial({size:.013,color:0xfff3df,transparent:true,opacity:.52,depthWrite:false}));scene.add(dust)
// Block printed washi, with broken ink and an uncoated fibre layer.
function printStock(color,kind=0){
 const c=sheet(512,444),ctx=c.getContext('2d')
 ctx.fillStyle=color;ctx.fillRect(0,0,512,444)
 ctx.strokeStyle='#ffe6bf9c';ctx.lineWidth=1.65
 for(let y=-2;y<=9;y++)for(let x=-2;x<=9;x++){
  let X=64*x+(y&1)*32,Y=y*55.5
  ctx.beginPath()
  if(kind===1){for(let j=1;j<6;j++){ctx.moveTo(X-6*j,Y);ctx.arc(X,Y,6*j,PI,2*PI)}}
  else if(kind===2){ctx.arc(X,Y,32,0,2*PI)}
  else for(let d of [-1,1]){
   let h=55.5*d
   ctx.moveTo(X,Y);ctx.lineTo(X+64,Y);ctx.lineTo(X+32,Y+h);ctx.lineTo(X,Y)
   for(let [a,b] of [[0,0],[64,0],[32,h],[32,0],[16,h/2],[48,h/2]]){ctx.moveTo(X+a,Y+b);ctx.lineTo(X+32,Y+h/3)}
  }
  ctx.stroke()
 }
 ctx.globalAlpha=.18;ctx.drawImage(pulp,0,0,512,444);ctx.globalAlpha=1
 for(let j=0;j<60000;j++){ctx.fillStyle=rand()<.52?color+'66':'#fff0c832';ctx.fillRect(rand()*512,rand()*444,rand()*3,rand()*2)}
 let map=tex(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return stock(0xffffff,{map})
}
const cinnabar=printStock('#aa2b20'),ink=printStock('#304b59',1),plum=printStock('#714357'),jade=printStock('#346564',2),gold=printStock('#b78335',2),pale=printStock('#e3d7c5')
const cranePaper=(()=>{
 const sceneSeed=seed
 const material=printStock('#ef8e30')
 seed=sceneSeed
 return material
})()
function printed(o,m){
 o.material=m
 const pos=o.geometry.attributes.position,uv=o.geometry.attributes.uv
 const a=V().fromBufferAttribute(pos,0),ex=V().fromBufferAttribute(pos,1).sub(a).normalize(),ey=V().fromBufferAttribute(pos,2).sub(a)
 ey.addScaledVector(ex,-ey.dot(ex)).normalize()
 for(let j=0;j<pos.count;j++){let v=V().fromBufferAttribute(pos,j).sub(a);uv.setXY(j,v.dot(ex)*.44,v.dot(ey)*.51)}
}
function crane(parent){
 let root=group(parent),wings=[],neck=group(root),tail=group(root)
 const A=[-.79,.03,0],B=[.93,.12,0],K=[-.05,-.42,.02],H=[-.12,.44,0]
 for(let side of [-1,1]){
  let P=[-.21,.02,.39*side],Q=[.42,.03,.25*side]
  facet(root,side===1?ivory:bone,A,P,K);facet(root,bone,P,Q,K);facet(root,pearl,Q,B,K);facet(root,ivory,A,H,P);facet(root,pearl,P,H,Q);facet(root,bone,H,B,Q)
  let w=group(root);w.position.set(-.08,.025,.22*side);wings.push(w)
  let front=[-.64,0,0],rear=[.86,.03,0],tip=[1.51,.02,2.56*side],ridge=[.02,.145,1.08*side],s=[.84,-.105,.73*side],edge=[1.28,-.02,1.93*side]
  facet(w,pearl,front,ridge,tip);facet(w,ivory,front,rear,ridge);facet(w,bone,ridge,rear,s);facet(w,ivory,ridge,s,tip);facet(w,grey,rear,edge,s);facet(w,orangeFold,s,edge,tip)
 }
 const n=[-1.61,1.29,.04],q=[-1.59,1.05,.135],b=[-2.13,.86,.073],l=[-.44,-.12,.18]
 facet(neck,ivory,A,n,q,l);facet(neck,bone,l,q,[-1.46,1.08,0],[-.29,.07,0]);facet(neck,pearl,A,[-1.69,1.21,-.07],n)
 facet(neck,pearl,n,[-1.82,1.19,.08],q);facet(neck,orangeFold,[-1.82,1.19,.08],b,q);facet(neck,orangeCrease,n,[-1.8,1.23,.04],[-1.82,1.19,.08])
 const end=[2.27,.98,-.23];facet(tail,ivory,[.25,.1,.23],end,[.81,-.04,.05]);facet(tail,bone,[.25,.1,.23],[.53,.32,0],end);facet(tail,orangeFold,[.81,-.04,.05],end,[1.19,.14,.01])
 root.fold=(f,t,collapse=0)=>{
  wings[0].rotation.x=mix(.88+sin(t)*.062+f*.63,1.51,collapse)
  wings[1].rotation.x=mix(.39+sin(t)*.073-f*1.9,-1.51,collapse)
  neck.rotation.z=mix(.08+f*.64,1.04,collapse)
  tail.rotation.z=mix(-.04-f*.36,-1.22,collapse)
 }
 root.traverse(o=>{if(!o.isMesh)return
 if(o.material===ivory||o.material===pearl)printed(o,cranePaper)
 else if(o.material===bone)printed(o,pale)})
 return root
}
const bird=crane(scene)
const leaf=group();leaf.rotation.z=PI/4
const laps=[]
for(let i=0;i<4;i++){
 const axis=group(leaf);axis.rotation.z=i*PI/2
 const flap=group(axis);flap.position.y=.64
 facet(axis,ivory,[0,0,0],[-.64,.64,0],[.64,.64,0])
 facet(flap,i===1?orangeFold:pearl,[-.64,0,0],[.64,0,0],[0,.64,0])
 laps.push(flap)
}
sea.position.z=10;dust.position.z=10
// All crane faces share a square unfolding target in the bird's local frame.
const letterCanvas=sheet(1024,1024),brush=letterCanvas.getContext('2d')
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 brush.drawImage(cranePaper.map.image,512*i,444*j)
}
brush.fillStyle='#f5e9d6';brush.fillRect(37,37,950,950)
brush.globalAlpha=.22
for(let i=0;i<3;i++)for(let j=0;j<3;j++)brush.drawImage(pale.map.image,512*i,444*j)
brush.drawImage(pulp,0,0,1024,1024);brush.globalAlpha=1
coverLettering.onPaper(brush,'赵苗豆',102,118,1.94)
brush.textAlign='left'
brush.fillStyle='#95634c'
brush.font='600 25px Georgia,serif'
brush.fillText('MIAODOU ZHAO',108,266)
function letterSeam(y){
 brush.save();brush.strokeStyle='#a65349';brush.lineWidth=2.3;brush.setLineDash([15,3,9,4]);brush.lineCap='round';
 brush.beginPath();brush.moveTo(106,y);brush.bezierCurveTo(277,y-6,513,y+7,702,y-1);brush.quadraticCurveTo(827,y-5,918,y);brush.stroke();brush.restore()
}
letterSeam(309)

const education=[
 ['中国人民大学','本科'],
 ['香港中文大学（深圳）','理学硕士']
]
education.forEach(([school,degree],i)=>{
 const y=395+i*67
 brush.fillStyle='#3a2b23';brush.textAlign='left'
 brush.font='650 37px "PingFang SC",sans-serif'
 brush.fillText(school,106,y)
 brush.fillStyle='#734b39';brush.textAlign='right'
 brush.font='500 34px "PingFang SC",sans-serif'
 brush.fillText(degree,916,y)
})
letterSeam(509)
brush.fillStyle='#3c3027';brush.textAlign='left'
brush.font='500 34px "PingFang SC",sans-serif'
const profileLines=[
 '对游戏/互联网行业具有长足热情，长期关注',
 '游戏海内外发行和平台生态趋势；掌握数据',
 '驱动的营销方法论，善于同AI协作，能快速',
 '学习新工具与新业务，具备较强的跨部门协作',
 '与项目管理能力。'
]
profileLines.forEach((line,i)=>brush.fillText(line,106,575+i*55))
const letter=stock(0xfffcf6,{map:tex(letterCanvas)})
// Hinge-connected strips open along each crease, sharing the full letter texture.
const letterFold=group(),letterStrips=[]
const stripCount=8,letterWidth=3.36,stripWidth=letterWidth/stripCount
for(let i=0;i<stripCount;i++){
 const geometry=new T.PlaneGeometry(stripWidth,letterWidth)
 geometry.translate(stripWidth/2,0,0)
 const uv=geometry.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setX(j,(i+uv.getX(j))/stripCount)
 letterStrips.push(mesh(letterFold,geometry,letter))
}
function poseLetter(amount){
 const angle=(1-amount)*1.52
 const width=stripWidth*cos(angle)
 for(let i=0;i<stripCount;i++){
  const strip=letterStrips[i]
  strip.position.set((i-stripCount/2)*width,i%2?stripWidth*sin(angle):0,0)
  strip.rotation.set(-PI/2,0,(i%2?-1:1)*angle,'ZXY')
 }
}
// Along a winding crease, each petal folds up into a bud and opens out.
const garden=group(),flowers=[],pathX=z=>.55*sin((10-z)*.43)
const lineCurve=new T.CatmullRomCurve3(Array.from({length:40},(_,i)=>{let z=8.2-i*.205;return V(pathX(z),-.734,z)}))
const stitchTotal=61,knotEvery=7,threadColors=[0x9e4036,0xbe6447,0xb25541,0xa44639]
const stitchMaterial=new T.MeshBasicMaterial({color:0xffffff})
const trail=new T.InstancedMesh(new T.CapsuleGeometry(.010,.096,3,6),stitchMaterial,stitchTotal)
const knots=new T.InstancedMesh(new T.CapsuleGeometry(.008,.044,3,6),stitchMaterial,Math.ceil(stitchTotal/knotEvery))
const threadPose=new T.Object3D(),vertical=V(0,1,0)
for(let i=0;i<stitchTotal;i++){
 const u=(i+.48)/stitchTotal,point=lineCurve.getPointAt(u),tangent=lineCurve.getTangentAt(u)
 threadPose.position.copy(point);threadPose.position.y+=.005*sin(i*2.7)
 threadPose.quaternion.setFromUnitVectors(vertical,tangent)
 threadPose.scale.set(1,.76+.24*(1+cos(i*2.2)),1);threadPose.updateMatrix()
 trail.setMatrixAt(i,threadPose.matrix)
 trail.setColorAt(i,new T.Color(threadColors[i%threadColors.length]))
 if(i%knotEvery===0){
  tangent.applyAxisAngle(vertical,.93)
  threadPose.position.y+=.009;threadPose.quaternion.setFromUnitVectors(vertical,tangent)
  threadPose.scale.setScalar(1);threadPose.updateMatrix()
  knots.setMatrixAt(i/knotEvery,threadPose.matrix);knots.setColorAt(i/knotEvery,new T.Color(0x793b32))
 }
}
garden.add(trail,knots)
const white=new T.Color(0xfffaf1),green=new T.Color(0x48776a),dyes=[plum,cinnabar,gold,jade,ink]
function butterfly(root,m){
 const wings=[]
 for(let d of [-1,1]){
  let w=group(root);wings.push(w)
  let a=[0,0,0],b=[d*.8,.55,0],c=[d*.54,.03,.18],e=[d*.37,-.49,.04]
  for(let tri of [[a,b,c],[a,c,e],[a,[d*.21,.43,.1],b],[a,e,[d*.08,-.32,.14]]])printed(facet(w,m,...tri),m)
 }
 return wings
}
const butterflies=[]
for(let i=0;i<42;i++){
 let g=group(garden),z=8.5-i*.207,side=i%2?1:-1,R=.54+rand()*.43,tall=i%4<2
 g.position.set(pathX(z)+side*(.72+rand()*(i%3?1.15:2.7)),-.75,z);g.rotation.y=rand()*PI;g.scale.setScalar(R)
 let stem=group(g),head=group(g),mat=stock(0xffffff),leafMat=stock(0xffffff),h=tall?1.05+rand()*1.22:.15+rand()*.32
 let dye=dyes[[0,2,1,0,4,1,2][i%7]],amount={value:0}
 mat.userData.ink=amount
 mat.onBeforeCompile=shader=>{
 shader.uniforms.dyeMap={value:dye.map};shader.uniforms.dyeLevel=amount
 shader.fragmentShader='uniform sampler2D dyeMap;uniform float dyeLevel;\n'+shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(dyeMap,vMapUv).rgb,smoothstep(0.,.34,dyeLevel-vMapUv.y*.64)*.88);')
 }
 facet(stem,leafMat,[-.045,0,0],[.055,0,.05],[0,h,0],[.01,0,-.08])
 for(let d of [-1,1])facet(stem,leafMat,[0,.02,0],[.21*d,.29,.11],[.48*d,h*.82,0],[.17*d,.34,-.12])
 let petals=[],N=tall?5:8
 for(let j=0;j<N*2;j++){
  let axis=group(head);axis.rotation.y=(j+(j>=N?.5:0))*2*PI/N
  let blade=group(axis);blade.scale.setScalar(j<N?1:.68)
  let w=tall?.31:.24,a=[0,0,0],b=[-w,.06,.44],c=[0,.15,tall?.94:.72],d=[w,.06,.44],e=[0,-.12,.48]
  let pts=(tall?[a,b,e,e,b,c,e,c,d,d,a,e]:[a,b,e,e,b,[-.16,.18,.67],e,[-.16,.18,.67],c,e,c,[.16,.18,.67],e,[.16,.18,.67],d,d,a,e]).flat()
  mesh(blade,geo(pts,pts.flatMap((x,k)=>k%3===0?[x+.5,pts[k+2]]:[])),mat,false)
  petals.push(blade)
 }
 let start=1.36+i*.022
 flowers.push({g,stem,head,h,amount,leafMat,petals,start,N,tall})
 if(i%6===3){let obj=group(garden),wings=butterfly(obj,dyes[(i+4)%5]);butterflies.push({obj,wings,start:start+.32,g})}
}
function blossom(x){
 garden.visible=x<3.88&&x>1.28
 if(!garden.visible)return
 trail.count=Math.ceil(stitchTotal*sm(1.55,2.94,x))
 knots.count=Math.ceil(trail.count/knotEvery)
 flowers.forEach(({g,stem,head,h,amount,leafMat,petals,start,N,tall},k)=>{
  let v=x-start,grow=sm(.06,.43,v),bud=sm(0,.2,v),bloom=sm(.21,.57,v)
  g.visible=v>0;if(!g.visible)return
  stem.scale.y=max(.001,grow);head.position.y=.04+(h-.04)*grow
  head.rotation.set(.09*sin(clock+k)*grow,bloom*.65,.13*cos(clock*.9+k)*grow)
  head.scale.setScalar(sm(0,.1,v)*(1-.64*bud+.57*bloom))
  petals.forEach((b,i)=>b.rotation.x=-1.45*bud+sm(.19+i*.008,.51+i*.009,v)*(i<N?(tall?1.13:1.46):.76))
  amount.value=sm(.16,.53,v);leafMat.color.copy(white).lerp(green,sm(.12,.43,v))
 })
 butterflies.forEach(({obj,wings,start,g},i)=>{
 let a=sm(0,.6,x-start),t=clock*1.7+i*3
 obj.visible=a>0;obj.scale.setScalar(.38*a)
 obj.position.set(g.position.x*(1-.54*a)+.46*sin(t),.38+a*(1.18+.39*cos(t)),g.position.z-1.4*a+.31*sin(t))
 obj.rotation.set(-.54,.48*cos(t),.43*sin(t));wings.forEach((w,j)=>w.rotation.y=(j?1:-1)*(.59+.62*sin(t*5)))
 })
}
const house=group(),screens=[],timber=stock(0x665248)
house.position.set(0,-.75,-.9)
for(let side of [-1,1]){
 let gate=group(house);screens.push(gate);gate.position.x=side*3.8
 let panel=mesh(gate,new T.PlaneGeometry(3.8,4.15),ivory);panel.position.set(-side*1.9,2.075,0)
 for(let i=0;i<=8;i++){let slat=mesh(gate,new T.BoxGeometry(i%4?.025:.066,4.2,.058),timber,false);slat.position.set(-side*i*.475,2.1,.045)}
 for(let y of [.1,.32,1.24,2.16,3.08,4.1]){let rail=mesh(gate,new T.BoxGeometry(3.8,.048,.08),timber,false);rail.position.set(-side*1.9,y,.06)}
 let handle=mesh(gate,new T.CircleGeometry(.18,32),cinnabar);handle.position.set(-side*3.51,2,.112)
 for(let j=0;j<7;j++){
  let pt=(i,k)=>[side*i*.3,5.93-i*.126+.003*i*i+(k%2?.07:0),1.32-k*.72]
  facet(house,j%2?bone:ivory,pt(0,j),pt(16,j),pt(16,j+1),pt(0,j+1))
 }
 facet(house,cinnabar,[0,5.93,1.31],[side*4.8,4.68,1.31],[side*4.54,4.52,1.28],[0,5.7,1.28])
 facet(house,pale,[0,5.84,.02],[side*4.7,4.55,.02],[side*3.8,4.12,.02],[0,4.12,.02])
 facet(house,bone,[side*3.81,0,0],[side*3.81,4.3,0],[side*5.7,5,-3.8],[side*5.7,0,-3.8])
}
for(let j=0;j<3;j++){let step=mesh(house,new T.BoxGeometry(8-j*.3,.15,2.1-j*.56),j===1?bone:ivory);step.position.set(0,j*.15,0)}
const loader=new T.TextureLoader(),maps={},picks=[],films=[],playing=[]
function photo(name){if(maps[name])return maps[name];let m=loader.load(images[name]);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return maps[name]=m}
function interactive(o,id){o.userData.id=id;picks.push(o)}
const url=i=>window.clipURL?window.clipURL(i):'assets/'+i+'.mp4'
function film(i,w,h,num){
 let root=group(),parts=[],img=photo(i===3?'hot.jpg':i+'0.jpg'),v=document.createElement('video');v.muted=true;v.playsInline=true;v.loop=true;v.preload='none'
 let vt=new T.VideoTexture(v);vt.colorSpace=T.SRGBColorSpace;v.onloadedmetadata=()=>{if(i===3&&v.duration>56)v.currentTime=54.9}
 v.ontimeupdate=()=>{if(i===3&&v.currentTime>57.4)v.currentTime=54.9}
 for(let j=0;j<num;j++){
  const g=group(root),b=new T.PlaneGeometry(w/num+.002,h),u=b.attributes.uv
  for(let k=0;k<u.count;k++)u.setX(k,(j+u.getX(k))/num)
  let m=new T.MeshBasicMaterial({map:img,side:T.DoubleSide}),panel=mesh(g,b,m);panel.position.x=w/num/2;interactive(panel,i)
  let page=mesh(g,new T.PlaneGeometry(w/num+.004,h+.048),ivory);page.position.set(w/num/2,0,-.014)
  parts.push(g)
 }
 const f={root,v,vt,i,img,parts,over:0,fold(a){
  let dx=w/num*cos(a),dz=w/num*sin(a)
  parts.forEach((g,j)=>{g.position.set((j-num/2)*dx,0,j%2?dz:0);g.rotation.y=(j%2?1:-1)*a
   let mat=g.children[0].material;mat.color.setScalar((1-(j%2?.68:.25)*sin(a))*(.91+.09*f.over));mat.map=!v.paused&&v.readyState>=2?vt:img})
 }}
 films[i]=f;return f
}
let cinema=film(3,8.64,4.86,2),reels=[0,1,2].map(i=>film(i,2.74,4.87,2))
// A closed gallery with a permanent aisle and rear wall. Each wide side panel
// pivots around a vertical crease as the camera turns toward the next display.
const room=group(),bays=[]
room.position.set(0,-.76,-13.6)
const limestone=stock(0xb6a89a),shadowPaper=stock(0x70645d),panelPaper=stock(0xd9cdbc)
const spine=group(room),sides=[]
for(const side of [-1,1]){
 let base=group(spine),wall=group(base),roof=group(wall),back=group(base)
 const slab=mesh(base,new T.BoxGeometry(6.2,.12,14),limestone,false)
 slab.position.set(side*3.1,-.05,7)
 wall.position.set(side*6.2,0,0);roof.position.y=6.5
 let face=mesh(wall,new T.BoxGeometry(.055,6.5,14),shadowPaper,false);face.position.set(0,3.25,7)
 let top=mesh(roof,new T.BoxGeometry(6.2,.06,14),panelPaper,false);top.position.set(-side*3.1,0,7)
 let rear=mesh(back,new T.BoxGeometry(6.2,6.5,.07),panelPaper,false);rear.position.set(side*3.1,3.25,0)
 for(let i=0;i<8;i++){
 let rib=mesh(wall,new T.BoxGeometry(.12,6.48,.052),timber,false);rib.position.set(0,3.25,.1+i*1.95)
 }
 for(let i=0;i<3;i++){
 let frame=mesh(back,new T.BoxGeometry(.046,6.48,.08),timber,false);frame.position.set(side*(4.85+i*.48),3.25,.06)
 }
 let band=mesh(base,new T.BoxGeometry(.026,.014,14),gold,false);band.position.set(side*.038,.02,7)
 const seam=mesh(back,new T.BoxGeometry(.036,6.5,.08),gold,false);seam.position.set(.02*side,3.25,.005)
 const foldWing=group(back);foldWing.position.set(side*4.72,0,.12)
 const trim=side===1?stock(0xb79376):stock(0x927563)
 facet(foldWing,trim,[0,0,0],[-side*1.76,3.25,.035],[0,6.5,0])
 facet(foldWing,bone,[0,0,0],[side*1.42,0,.01],[0,6.5,0])
 const cross=mesh(back,new T.BoxGeometry(6.17,.028,.076),gold,false);cross.position.set(side*3.1,.23,.02)
 sides.push({base,wall,roof,back,side,foldWing,trim})
}
const ambientGallery=new T.PointLight(0xffe8cb,23,18,1.8)
ambientGallery.position.set(0,5.8,-10.3)
scene.add(ambientGallery)
// Raster field shared by the architectural surfaces. Media keep their own materials and ray targets.
const fieldCanvas=sheet(8,8),ctxGrid=fieldCanvas.getContext('2d',{alpha:false}),atlas=tex(fieldCanvas)
atlas.generateMipmaps=false;atlas.minFilter=atlas.magFilter=T.LinearFilter
const galleryBase={value:new T.Color()}
const fieldU={galleryBase,screenSize:{value:new T.Vector2()},fieldMap:{value:atlas},gridMix:{value:0},foldMix:{value:0}}
const fieldMaterials=new Map()
room.traverse(o=>{
 if(!o.isMesh)return
 if(!fieldMaterials.has(o.material)){
 const m=o.material.clone()
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,fieldU)
 s.vertexShader='varying vec2 localPage;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n localPage=uv;')
 s.fragmentShader='uniform vec3 galleryBase;uniform vec2 screenSize;uniform sampler2D fieldMap;uniform float gridMix,foldMix;varying vec2 localPage;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 screenUV=gl_FragCoord.xy/screenSize;
 vec3 gridInk=texture2D(fieldMap,screenUV).rgb;
 vec3 paperInk=texture2D(fieldMap,localPage).rgb;
 float lum=dot(outgoingLight,vec3(.3,.6,.1));
 vec3 solidPaper=galleryBase*(.66+.27*clamp(lum,0.,1.));
 vec3 folded=mix(paperInk,solidPaper,.32)*(.77+.24*clamp(lum,0.,1.));
 outgoingLight=mix(solidPaper,mix(gridInk,folded,foldMix),gridMix);
 #include <opaque_fragment>`).replace('#include <fog_fragment>','#include <fog_fragment>\n gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(gridInk,1.)).rgb,gridMix*(1.-foldMix));')
 }
 m.customProgramCacheKey=()=> 'paper-field-v2'
 fieldMaterials.set(o.material,m)
 }
 o.material=fieldMaterials.get(o.material)
})
const palettes=[
 ['#f5e5e1','#b7847b','#b95343','#bd8053','#eec0a5','#66312a','#8b6359'],
 ['#edf4f7','#648aa1','#7a9db2','#577d96','#6493b6','#98c8d0','#426881']
]
let frameGrid='',gx,gy,cellW,cellH,colorsGrid,fieldKind,stamp
const marksGrid='.:;=+ts%XS8#@'
function tile(ix,iy,c,a,g=8){
 if(ix<0||iy<0||ix>=gx||iy>=gy)return
 const hash=Math.abs((ix*713+iy*319+ix*iy*17+stamp)%97)
 ctxGrid.fillStyle=colorsGrid[c];ctxGrid.globalAlpha=a
 ctxGrid.fillRect(ix*cellW+1,iy*cellH+1,cellW-2,cellH-2)
 ctxGrid.fillStyle=hash<6?colorsGrid[3]:colorsGrid[6];ctxGrid.globalAlpha=a*.85
 ctxGrid.fillText(marksGrid[min(12,max(0,g+hash%4-2))],(ix+.5)*cellW,(iy+.53)*cellH)
}
function koi(cx,cy,ang,t,size,variant){
 const C=cos(ang),S=sin(ang),R=Math.ceil(size*14)
 for(let j=Math.floor(cy)-R;j<=cy+R;j++)for(let i=Math.floor(cx)-R;i<=cx+R;i++){
 const dx=(i-cx)/size,dy=(j-cy)/size,u=dx*C+dy*S
 if(u>7||u< -13)continue
 let y=-dx*S+dy*C-2.35*sm(0,12,-u)*sin(t+u*.34)
 const v=abs(y),body=3.21*Math.sqrt(max(0,1-((u-1)/6.3)**2))*(.88+.115*u/3)
 const fin=u>-3&&u<2&&v<4.7-abs(u+1)*.84&&v>1.1
 const tail=u< -4&&v<.82+max(0,-u-8)*.72&&u< -7.7?u> -10.1-v: u< -4&&u>=-8&&v<1.03
 if((body<=0||v>body)&&!fin&&!tail)continue
 let c=fin||tail?3:cos(.87*u+variant)+sin(1.14*y+variant)+.24*cos(u*y)>.28?2:4
 if(u>3.35&&u<4.8&&v>1.05&&v<2.1)c=5
 tile(i,j,c,fin?.66:tail?.81:.98,fin?4:tail?6:c===2?11:8)
 }
 for(let k=0;k<9;k++)tile(Math.round(cx-(13+k)*C*size+S*sin(t+k)),Math.round(cy-(13+k)*S*size-C*cos(t+k)),1,.29-k*.03,1)
}
function snow(cx,cy,angle,r,type){
 const sector=PI/3
 for(let j=Math.floor(cy-r);j<=cy+r;j++)for(let i=Math.floor(cx-r);i<=cx+r;i++){
  const dx=i-cx,dy=j-cy,d=Math.hypot(dx,dy)
  if(d>r)continue
  let a=Math.atan2(dy,dx)-angle;a-=Math.round(a/sector)*sector
  const u=d*cos(a),v=abs(d*sin(a))
  const inner=u>=r*.36&&u<=r*.65&&abs(v-(u-r*.36)*.89)<.53
  const outer=u>=r*.63&&u<=r*.92&&abs(v-(u-r*.63)*.78)<.50
  if(v<.60||inner||outer||d<1.14)tile(i,j,d<1.4?3:inner||outer?2:1,(type===2?.43:.55)+.14*u/r,9-Math.floor(4*u/r))
 }
}
function marginArt(x,t){
 const kind=x<4.56?0:1,dist=abs(x-kind-4)
 fieldU.screenSize.value.set(canvas.width,canvas.height)
 galleryBase.value.set(palettes[kind][0])
 fieldU.gridMix.value=sm(3.50,3.92,x)*(1-sm(5.83,6.71,x))
 fieldU.foldMix.value=sm(.105,.358,dist)
 if(x<3.46||x>6.65)return
 const cycle=Math.floor(t*19),keyGrid=[kind,cycle,W,H].join(':')
 if(frameGrid===keyGrid)return
 frameGrid=keyGrid;stamp=Math.floor(t*2);fieldKind=kind;colorsGrid=palettes[kind]
 gx=Math.round(W/max(7,min(13,W/130)));gy=Math.round(gx*H/W)
 cellW=cellH=14
 if(fieldCanvas.width!==gx*14||fieldCanvas.height!==gy*14){atlas.dispose();fieldCanvas.width=gx*14;fieldCanvas.height=gy*14}
 const c=ctxGrid;c.globalAlpha=1;c.fillStyle=colorsGrid[0];c.fillRect(0,0,gx*14,gy*14)
 c.font='bold 11px Menlo,monospace';c.textAlign='center';c.textBaseline='middle'
 c.fillStyle=colorsGrid[1]
 for(let j=0;j<gy;j++)for(let i=0;i<gx;i++){
 const a=Math.hypot(i/gx-(mouse.x+1)*.5,j/gy-(1-mouse.y)*.5)
 c.globalAlpha=.064+.012*sin(i*.16+j*.13+t*.61)+.01*cos(j*.27-t*.5)+.012*((i*7+j*13+i*j)%11)/11+.095*bell(a,0,.12)
 c.fillRect(i*14,j*14,13,13)
 }
 const sc=min(1.13,gx/124,gy/75)
 if(kind===0){
 for(let k=0;k<5;k++){
 let phase=t*.146+k*PI*.4+.14*sin(.32*t+k),a=phase-.203*sin(4*phase),rx=gx*.435,ry=gy*.405
 let xx=gx*.5+rx*Math.sign(cos(a))*pow(abs(cos(a)),.54),yy=gy*.5+ry*Math.sign(sin(a))*pow(abs(sin(a)),.54)
 let ang=Math.atan2(ry*cos(a)*pow(abs(sin(a))+.001,-.46),-rx*sin(a)*pow(abs(cos(a))+.001,-.46))
 let dx=xx-gx*(mouse.x+1)/2,dy=yy-gy*(1-mouse.y)/2,d=Math.hypot(dx,dy)
 let z=bell(d,0,18)*5/(d+.2)
 koi(xx+dx*z,yy+dy*z,ang,t*4.4+k,sc*(k%2?.8:1.04),k)
 }
 }else{
  const flakes=[[.085,.57,8.6],[.118,.83,6.6],[.935,.245,7.1],[.906,.815,8.4]]
  for(let k=0;k<flakes.length;k++){
   const [left,height,radius]=flakes[k],y=gy*(height+.045*sin(t*.28+k*2.1))
   const u=left+.017*sin(t*.21+k*3)
   snow(gx*u+.79*sin(y*.13+k)+mx*.62,y,t*(k%2?.09:-.10)+k,radius*sc,k%3)
  }
 }
 c.globalAlpha=1;atlas.needsUpdate=true
}
function pleat(p,phase){
 room.visible=p>.65&&p<3.78
 ambientGallery.intensity=0
 if(!room.visible)return
 const v=p>=2?phase:p%1,turn=p>=1?sin(PI*v)**2:0,exit=sm(3.17,3.91,p)
 ambientGallery.intensity=23*sm(.72,1,p)*(1-exit)
 const tone=sm(1.22,1.83,p),print=sm(2.22,3.78,p)
 panelPaper.color.setHex(0xb69076).lerp(new T.Color(0xaabac3),tone).lerp(new T.Color(0xd8cfb8),print)
 shadowPaper.color.setHex(0x733634).lerp(new T.Color(0x394e63),tone).lerp(new T.Color(0x415f58),print)
 spine.rotation.y=.17*sin(v*PI*2)*turn
 sides.forEach(({base,wall,roof,back,side,foldWing,trim})=>{
  trim.color.copy(shadowPaper.color)
  const delay=side>0?.06:0
  roof.rotation.z=-side*1.57*sm(0,.32,turn)
  wall.rotation.z=-side*1.51*sm(.09+delay,.59,turn)
  foldWing.rotation.y=side*(.21+1.24*sm(.04,.45,turn))
  back.rotation.x=1.54*sm(.23+delay,.77,turn)
  base.rotation.z=side*1.12*sm(.5,1,turn)
 })
 room.position.y=-.76-exit*7
 room.position.z=-13.6-exit*2
}
// Ink is rasterised only once. Pleats, lighting and camera depth remain in WebGL.
const archive=group();archive.position.set(0,2.8,-15)
let rows=docs.map(([label],i)=>{
 let c=sheet(2048,300),p=c.getContext('2d');p.fillStyle='#ffffff';p.font='900 220px "PingFang SC","Microsoft Yahei",Arial,sans-serif';p.textAlign='center';p.textBaseline='middle';let len=p.measureText(label).width,scale=min(1,1980/len);p.translate(1024,150);p.scale(scale,scale);p.fillText(label,0,8);p.strokeStyle='#fff';p.lineWidth=3;p.strokeText(label,0,8)
 let map=tex(c),g=group(archive),mat=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,color:0x211e1c,roughness:1})
 mat.flatShading=true
 mat.onBeforeCompile=shader=>{
  shader.uniforms.crease={value:0};mat.userData.crease=shader.uniforms.crease
  shader.fragmentShader='uniform float crease;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float u=vMapUv.x*32.;
    float side=mod(floor(u),2.);
    float shadow=exp(-min(fract(u),1.-fract(u))*12.);
    outgoingLight+=vec3(crease*(.004+.018*side)*(1.-.76*shadow));
    diffuseColor.a*=1.-crease*(.21*side-.054*shadow);
    #include <opaque_fragment>`)
 }
 let width=min(10.4,6.75*1800/(len*scale))*.96,n=32,rowHeight=width*300/2048*.83,geo=new T.PlaneGeometry(width,rowHeight,n,1),o=mesh(g,geo,mat,false),pos=geo.attributes.position
 const badge=group(archive)
 const dye=[cinnabar,plum,jade,gold,ink,cinnabar,jade][i]
 const forms=[
 [[-1,.12],[-.8,.5],[-.37,.23],[.25,.96],[.1,.24],[1,.63],[.11,-.6],[-.4,.05],[-.76,.28]],
 [[-.91,.66],[-.25,.45],[0,.05],[.28,.46],[.92,.67],[.62,.04],[.23,-.07],[.56,-.57],[.15,-.51],[0,-.16],[-.17,-.54],[-.57,-.58],[-.26,-.08],[-.65,.04]],
 [[-.8,.8],[-.05,.51],[0,.17],[.78,.82],[.54,.05],[.17,0],[.79,-.81],[.04,-.5],[0,-.17],[-.78,-.8],[-.53,-.04],[-.17,0]],
 Array.from({length:10},(_,j)=>{let r=j%2?.34:.86;return [r*sin(j*PI/5),r*cos(j*PI/5)]}),
 [[-1,.07],[-.39,.56],[.34,.31],[.55,.04],[.96,.45],[.86,0],[.97,-.44],[.55,-.04],[.28,-.36],[-.4,-.47]],
 [[-.96,.06],[-.56,.07],[-.03,.81],[-.03,.08],[.03,.08],[.03,.57],[.52,.06],[.98,.06],[.55,-.43],[-.56,-.43]],
 [[-.96,.73],[.98,.12],[-.34,-.78],[-.26,-.19],[.53,.08],[-.43,-.09]]
 ][i]
 const parts=forms.map((v,j)=>{
 const k=(j+1)%forms.length,pt=l=>[...forms[l],l%2?.085:-.06]
 const ob=facet(badge,dye,[0,0,.24],pt(j),pt(k));printed(ob,dye)
 const attr=ob.geometry.attributes.position,base=attr.array.slice()
 const corner=l=>{let a=PI*.75-2*PI*l/forms.length;return [cos(a),sin(a),0]}
 const target=[0,0,0,...corner(j),...corner(k)]
 return {attr,base,target,ob}
 })
 badge.userData.parts=parts
 let hit=mesh(badge,new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({visible:false}),false);interactive(hit,30+i)
 let zone=mesh(g,new T.PlaneGeometry(width*len*scale/2048,.82),new T.MeshBasicMaterial({visible:false}),false);interactive(zone,30+i)
 return {g,mat,badge,pos,geo,n,width,rowHeight,hit,zone}
})
let W,H,aspect,unit,progress=0,goal=0,mouse=new T.Vector2(9,9),mx=0,my=0,hot=-1,modal=false,topic=-1,old=0,clock=0,drag,skip=false,auto=null,manual=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const reelStart=6,reelEnd=8,archiveStart=10,end=archiveStart+docs.length-1
$('#archive-link').dataset.to=archiveStart
history.scrollRestoration='manual'
function size(){
 W=innerWidth;H=innerHeight;aspect=W/H;unit=H*.99;document.body.style.setProperty('--length',(unit*end+H)+'px')
 renderer.setPixelRatio(min(devicePixelRatio,1.65));renderer.setSize(W,H,false);camera.aspect=aspect;camera.updateProjectionMatrix()
 scrollTo(0,goal*unit)
}
size();addEventListener('resize',size)
// The production spreads hold their room. The last turn leads straight to the archive.
function sceneProgress(scroll){
 if(scroll<=4)return scroll
 if(scroll<reelStart)return 4+sm(5.33,reelStart,scroll)
 if(scroll<archiveStart)return 5+2*sm(9.43,archiveStart,scroll)
 return 7+scroll-archiveStart
}
function stepReel(direction){
 seek(reelStart+clamp((Math.round(goal)-reelStart+direction)/2)*2)
}
$('#reel-prev').onclick=()=>stepReel(-1)
$('#reel-next').onclick=()=>stepReel(1)
function seek(p){auto=max(0,min(end,p));goal=auto;scrollTo(0,goal*unit)}
document.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>seek(+b.dataset.to))
$('#next').onclick=()=>{
 const x=sceneProgress(progress)
 if(progress>end-.05)seek(0)
 else if(x>=6.82)activate(30+Math.round(x-7))
 else seek(Math.floor(progress+.09)+1)
}
// A chapter jump owns its destination until the viewer scrolls again. Late
// scroll notifications from focus or a resize must not pull the camera back.
addEventListener('scroll',()=>{if(!modal&&auto===null)goal=min(end,scrollY/unit)},{passive:true})
addEventListener('touchstart',()=>{if(!modal)auto=null},{passive:true})
addEventListener('wheel',e=>{if(e.ctrlKey)return
 let side=abs(e.deltaX)>abs(e.deltaY),delta=(side?e.deltaX:e.deltaY)*(e.deltaMode===1?19:e.deltaMode===2?H:1)
 if(modal){
  if(topic>=0&&(side||!archiveGrid.contains(e.target))){
   e.preventDefault()
   archiveGrid.scrollTop+=delta
  }
  return
 }
 if(side){e.preventDefault();seek(goal+delta/unit)}else auto=null
},{passive:false})
let activeView=-1
function hide(){
 const screened=activeView===3
 if(topic>=0)clearTimeout(archiveSettle)
 modal=false;topic=-1;activeView=-1;document.body.classList.remove('overlay')
 $('#wall').hidden=$('#media').hidden=$('#close').hidden=true
 const video=$('#media video');video.pause();video.removeAttribute('src');video.load()
 mouse.set(9,9)
 if(screened){
  seek(4);progress=4;screening.update(4);screening.relight()
 }else scrollTo(0,goal*unit)
}
$('#close').onclick=hide;$('#media').onclick=e=>{if(e.target===$('#media'))hide()}
$('#media video').addEventListener('ended',()=>{if(activeView===3)hide()})
function openView(){modal=true;document.body.classList.add('overlay');$('#close').hidden=false;stopPreview();screening.stopPreview();$('#close').focus({preventScroll:true})}
const archiveWall = $('#wall'), archiveGrid = $('#grid'), archiveTitle = $('#wall-title')
const archiveDeck = $('#archive-deck'), archiveSpace = $('#archive-scroll-space')
const archiveProject = $('#archive-project-name'), archiveLabel = $('#archive-card-label'), archiveCounter = $('#archive-page-counter')
const archiveCardStep = 145
let archiveCards = [], archivePosition = 0, archiveSelected = -1, archiveFrame = 0, archiveSettle
const stepArchive=direction=>showWall((topic+direction+docs.length)%docs.length)
$('#archive-prev').onclick=()=>stepArchive(-1)
$('#archive-next').onclick=()=>stepArchive(1)
function drawArchiveCards(){
 archiveFrame=0
 if(topic<0||!archiveCards.length)return
 const target=min(archiveCards.length-1,max(0,archiveGrid.scrollTop/archiveCardStep))
 archivePosition=reduced?Math.round(target):mix(archivePosition,target,.3)
 if(abs(target-archivePosition)<.007)archivePosition=target
 const selected=Math.round(archivePosition)
 archiveCards.forEach(({figure},index)=>{
  const offset=index-archivePosition, distance=abs(offset)
  figure.style.visibility=distance<3.35?'visible':'hidden'
  if(distance>=3.35)return
  const direction=Math.sign(offset), leading=min(1,distance), trailing=max(0,distance-1)
  const spread=direction*(.65*leading+.50*trailing)
  const depth=-125*distance, angle=reduced?0:direction*min(48,35*leading+6*trailing)
  figure.style.setProperty('--card-x',spread.toFixed(3))
  figure.style.setProperty('--card-y',min(36,10*distance).toFixed(2)+'px')
  figure.style.setProperty('--card-depth',depth.toFixed(2)+'px')
  figure.style.setProperty('--card-angle',angle.toFixed(2)+'deg')
  figure.style.setProperty('--card-scale',max(.72,1-.07*distance).toFixed(3))
  figure.style.setProperty('--card-tint',max(.70,1-.11*distance).toFixed(3))
  figure.style.opacity=1-sm(2.46,3.35,distance)
  figure.style.zIndex=60-Math.round(distance*14)
 })
 if(selected!==archiveSelected){
  archiveSelected=selected
  const {name,caption}=archiveCards[selected]
  archiveProject.textContent=name
  archiveLabel.textContent=caption
  archiveCounter.textContent=String(selected+1).padStart(2,'0')+' / '+String(archiveCards.length).padStart(2,'0')
 }
 if(!reduced&&archivePosition!==target)archiveFrame=requestAnimationFrame(drawArchiveCards)
}
function moveArchiveCard(direction){
 const index=min(archiveCards.length-1,max(0,Math.round(archiveGrid.scrollTop/archiveCardStep)+direction))
 archiveGrid.scrollTo({top:index*archiveCardStep,behavior:'instant'})
}
archiveGrid.addEventListener('scroll',()=>{
 if(topic<0)return
 if(!archiveFrame)archiveFrame=requestAnimationFrame(drawArchiveCards)
 clearTimeout(archiveSettle)
 archiveSettle=setTimeout(()=>{
  if(topic<0)return
  const current=archiveGrid.scrollTop/archiveCardStep
  if(abs(current-Math.round(current))>.015)moveArchiveCard(0)
 },165)
},{passive:true})
function showWall(i){
 if(!modal)openView()
 topic=i
 archiveWall.hidden=false
 const [title,projects]=docs[i]
 coverLettering.heading(archiveTitle,title)
 clearTimeout(archiveSettle)
 if(archiveFrame)cancelAnimationFrame(archiveFrame)
 archiveSelected=-1;archivePosition=0
 archiveCards=projects.flatMap(([name,cards])=>cards.map(({file,caption})=>{
  const figure=document.createElement('figure'),image=document.createElement('img')
  image.addEventListener('load',()=>image.style.setProperty('--paper-ratio',image.naturalWidth/image.naturalHeight),{once:true})
  image.src=images[file]||'assets/'+file
  image.alt='';image.draggable=false;image.decoding='async'
  figure.append(image)
  return {figure,name,caption}
 }))
 archiveDeck.replaceChildren(...archiveCards.map(({figure})=>figure))
 archiveSpace.style.height=(archiveCards.length-1)*archiveCardStep+'px'
 archiveGrid.scrollTo({top:0,behavior:'instant'})
 drawArchiveCards()
}
let opening=-1,unfold=0,held=-1,releaseId=-1;function activate(id){
 if(id<0||(id>=10&&id<30))return
 if(id>=30){unfold=min(.58,unfold);opening=id-30;seek(archiveStart+opening);return}
 activeView=id
 openView();$('#media').hidden=false
 const video=$('#media video')
 video.poster=images[id===3?'hot.jpg':id+'0.jpg']
 video.src=url(id);video.play().catch(()=>{})
}
screening.connect({source:()=>url(3),play:()=>activate(3)})
addEventListener('keydown',e=>{if(e.key==='Escape'&&modal){hide();return}if(e.target.tagName==='VIDEO')return
 if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){
  const horizontal=e.key==='ArrowLeft'||e.key==='ArrowRight'
  const direction=e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1
  e.preventDefault()
  if(modal){
   if(topic<0)return
   moveArchiveCard(direction)
  }else if(horizontal&&goal>=reelStart-.15&&goal<=reelEnd+.15)stepReel(direction)
  else seek(Math.round(goal)+direction)
 }
 if(e.key==='Enter'&&!modal&&e.target===document.body){{
  const x=sceneProgress(progress)
  activate(hot>=0?hot:x>=6.82?30+Math.round(x-7):abs(progress-4)<.22?3:progress>=reelStart-.15&&progress<=reelEnd+.15?Math.round(clamp((progress-reelStart)/2)*2):-1)
 }}
})
const ray=new T.Raycaster()
function pick(){ray.setFromCamera(mouse,camera);return ray.intersectObjects(picks,false).find(v=>{for(let g=v.object;g;g=g.parent)if(!g.visible)return false;return true})?.object.userData.id??-1}
function point(e){mouse.set(2*e.clientX/W-1,1-2*e.clientY/H)}
addEventListener('pointermove',point)
canvas.onpointerleave=()=>mouse.set(9,9)
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,goal];skip=false;point(e);held=pick()-30}
canvas.onpointermove=e=>{if(drag){let dx=drag[0]-e.clientX,dy=drag[1]-e.clientY;if(abs(dx)+abs(dy)>7)skip=true;if(abs(dx)>abs(dy)&&skip)seek(drag[2]+dx/(W*.62))}}
canvas.onpointercancel=()=>{held=-1;drag=null;skip=true};addEventListener('pointerup',()=>{held=-1;drag=null})
canvas.onclick=e=>{if(skip)return;point(e);let id=pick();if(id>=0)activate(id);}
function stopPreview(){films.forEach(f=>f.v.pause())}
function previewFilm(id){if(hot===id)return;hot=id;stopPreview()
 if(id>=0&&id<4){let v=films[id].v;if(!v.src)v.src=url(id);v.play().catch(()=>{})}}
// Continuous world-space dolly. The lens and every hinge read the same coordinate.
const curve=pts=>new T.CatmullRomCurve3(pts.map(a=>V(...a)),false,'catmullrom',.43)
const route=curve([
 [0,2.9,20],[.93,5.7,15.1],[0,7.7,10.65],[1.22,6.13,9.9],[-1.13,2.92,9.02],
 [-.66,1.95,6.81],[.04,2.16,4.1],[.12,2.44,.99],[0,2.81,-3.78],
 [-1.61,3.18,-4.55],[0,2.83,-3.98],[1.6,3.29,-4.72],[0,3.04,-3.54],
 [.57,3.22,-4.22],[0,2.8,-4.35]
])
const look=curve([
 [0,2.36,10],[.28,1.45,10.17],[0,.29,10.04],[.38,.75,9.56],[.08,1.4,6.05],
 [-.31,1.75,2.25],[0,2.11,-1.43],[0,2.4,-7.36],[0,2.8,-12],
 [.29,2.62,-12],[0,2.8,-12],[-.31,2.65,-12],[0,2.85,-12],[0,2.78,-13],[0,2.8,-15]
])
const flight=curve([
 [1.27,3.18,10],[.45,1.69,10.08],[0,.28,10.04],[.19,.69,9.61],[.37,1.65,6.34],
 [-.27,1.86,3.46],[.15,2.01,.78],[.48,2.73,-3.45],[3.55,4.65,-11.7],
 [3.26,4.29,-11.18],[3.65,4.65,-11.48],[3.55,4.41,-11.4],[3.6,4.65,-11.66],
 [1.64,4.13,-10.53],[0,3.13,-14.33]
])

// The copy is deliberately separate from the camera and chapter timing.
const stories=[
 [0,.54,'作品网页展示：','产品·市场·AIGC','','intro'],
 [1.63,2.63,'',['AIGC创作：','是什么让人停下来？'],'联动短片 · 创意设定、分镜与制作管理\n买量素材 · 拆解开场、提炼并演示游戏卖点','notebook','', 'AIGC'],
 [3.04,3.87,'',['长视频·','创意与制作管理'],'当《无畏契约》的角色走进海底捞，游戏里的技能成了餐桌上的战术。我从创意做到成片，用制作画布跟进每个镜头的进度和修改。','theatre','把两个世界放在同一桌'],
 [4.73,5.31,'',['买量短前贴：','公式提炼与资产复用。'],'这三支素材用同一个公式：A 面用视觉钩子抛出问题，B 面用游戏玩法给出解法。角色、镜头和 Prompt 模块可以接着用在新素材里。','ad-copy','提出问题，解决问题'],
 [6.77,docs.length+6.23,'',['能力档案'],'点击折纸或分类名称，查看该类别的作品预览。','archive-intro']
]
const story=$('#story')
const coverLight=$('#cover-light'),title=$('#title')
coverLettering.wordmark(title)
let lastStory=-1
function narrate(x,exhibit){
 if(exhibit){story.hidden=true;return}
 const index=stories.findIndex(([start,end])=>x>=start&&x<=end)
 story.hidden=index<0
 if(index<0)return
 const [start,end,label,heading,body,style,lead='',accent='']=stories[index]
 if(lastStory!==index){
  story.className=style
  story.children[0].textContent=label
  const headline=story.children[1]
  if(index===0||Array.isArray(heading))coverLettering.heading(headline,heading,accent)
  else{headline.removeAttribute('aria-label');headline.textContent=heading}
  story.children[2].textContent=lead
  story.children[3].textContent=body
  lastStory=index
 }
 const fade=(index===0?1:sm(start,start+.13,x))*(1-sm(end-.14,end,x))
 story.style.opacity=fade
 story.style.transform='translateY('+(1-fade)*22+'px)'
}
// All surfaces share world coordinates and their own physical hinge.
const accent=new T.Color(0xc82829);let fadeColor=new T.Color(0xf4f1ea),darkColor=new T.Color(0xe5c6af),lastIndex=-1,previousLight=-1
const readingStops=[{at:1,hold:850,spent:false,until:0},{at:4,hold:1050,spent:false,until:0}]
function nextPrompt(scroll,x){
 if(scroll>end-.05)return '回到开场'
 if(scroll<.63)return '滚动跟随纸鹤'
 if(scroll<.985)return '滚动展开纸鹤'
 if(scroll<1.65)return '继续滚动，折回纸鹤'
 if(scroll<2.72)return '沿花径前行'
 if(scroll<3.93)return '进入放映室'
 if(scroll<4.22)return '继续滚动 · 制作过程'
 if(scroll<5.45)return '继续滚动 · 买量素材'
 if(scroll<5.93)return '切换空间 · 买量放映室'
 if(scroll<7.67)return '点击播放 · 滚动切换素材'
 if(scroll<8.2)return '继续滚动 · 素材沉淀'
 if(x<6.82)return '继续滚动 · 能力档案'
 return '查看当前分类'
}
function approachScene(now,alpha){
 const next=progress+(goal-progress)*(reduced?1:min(alpha,.119/max(.001,abs(goal-progress))))
 if(reduced)return next
 for(const stop of readingStops){
  if(goal<stop.at-.12&&progress<stop.at-.12){stop.spent=false;stop.until=0}
  if(goal<stop.at-.025)continue
  if(!stop.spent&&progress<stop.at&&next>=stop.at-.001){
   stop.spent=true;stop.until=now+stop.hold
  }
  if(now<stop.until)return stop.at
 }
 return next
}
function draw(now){
 requestAnimationFrame(draw);let dt=min(.06,(now-old)/1000);old=now
 if(modal||document.hidden)return
 clock+=reduced?0:dt;let t=clock,alpha=1-Math.exp(-dt*6.7)
 let active=mouse.x<2;mx+=((active?mouse.x:0)-mx)*alpha;my+=((active?mouse.y:0)-my)*alpha
 progress=approachScene(now,alpha);if(abs(progress-goal)<.00015)progress=goal
 const x=sceneProgress(progress)
 const screeningActive=screening.update(progress),exhibit=screening.updateExhibits(progress)
 const phase=x>=5?clamp((x-5)/2):x-Math.floor(x)
 let p=x<4?x/4:x-3,light=sm(3.04,3.93,p),narrow=clamp((1.35-aspect)*1.3),fit=min(1,aspect/1.57)
 let u=min(x/7,1);route.getPoint(u,camera.position);let aim=look.getPoint(u)
 const meadow=sm(1.56,2.13,x)*(1-sm(2.64,3.21,x))
 garden.scale.x=.68+.32*fit
 camera.position.z+=meadow*(.66+.69*narrow)
 camera.position.y+=meadow*(.46+.58*narrow)
 aim.y-=meadow*.59
 camera.fov=37+meadow*(6+6*narrow);camera.updateProjectionMatrix()
 if(x>=4&&x<7){
 let lift=sin(PI*phase)**2*(1-sm(6.46,6.82,x)),dir=x>=5?-1:1
 camera.position.x+=dir*5.6*sin(2*PI*phase)*lift
 camera.position.y+=lift*(8.45+1.3*narrow);camera.position.z+=lift*4.9
 aim.y-=lift*1.62;aim.z+=lift*4.4;camera.fov+=lift*14;camera.updateProjectionMatrix()
 }
 const letterFacing=sm(.88,1,x)*(1-sm(1.08,1.25,x))
 camera.position.x+=mx*.19*(1-letterFacing);camera.position.y+=my*.12*(1-letterFacing);camera.lookAt(aim);camera.rotateZ(.038*sin(x*2*PI)*(1-light)*(1-letterFacing))
 key.position.set(aim.x-1.45,9.1,aim.z+2.2);key.target.position.copy(aim);key.intensity=156+light*14
 ambient.intensity=1.24+light*.18;scene.fog.color.copy(darkColor).lerp(fadeColor,light);scene.fog.density=mix(.026,.003,light)
 sea.visible=p<3.45;sea.position.y=-.76-sm(3.17,3.85,p)*6;dust.position.y=.14*sin(t*.43);dust.material.opacity=.35*(1-light)*(1-sm(.52,.66,x)+sm(1.76,1.94,x))
 const lilyVisibility=1-sm(.98,1.52,x)
 lilyPads.visible=lilyVisibility>0
 if(lilyPads.visible)lilies.forEach(({pad,x})=>{
  pad.position.x=x*min(1,aspect/.99)
  pad.material.opacity=lilyVisibility*.94
 })
 coverLight.style.opacity=1-sm(.49,1.47,x)
 document.body.style.setProperty('--light',light)
 const galleryIndex=x<4.52?0:1
 document.body.style.setProperty('--gallery-paper',x>=6.64?'radial-gradient(ellipse at 50% 38%,#fffdf7,#f4f1ea 55%,#e4ddd0)':palettes[galleryIndex][0])
 document.body.style.setProperty('--gallery-opacity',max(light,sm(3.32,3.93,x)))
 document.body.classList.add('light')
 let lift=sm(.02,.85,x),entry=reduced?1:max(sm(.22,1.8,t),sm(0,.14,x))
 leaf.visible=entry<.73;leaf.position.set(.8*fit,2.55+(1-entry)*.86,10.3);leaf.rotation.z=.2+entry*1.36;leaf.rotation.y=entry*1.78;leaf.scale.setScalar((1-sm(.42,.73,entry))*min(1,aspect*1.3))
 laps.forEach((g,i)=>g.rotation.x=sm(i*.065,.37+i*.065,entry)*2.92)
 blossom(x);house.visible=x>1.56&&x<3.91
 const build=sm(1.56,2.58,x),door=sm(2.46,3.42,x)
 house.scale.set(min(.94,aspect/1.73),max(.001,build*.91),1);screens.forEach((gate,i)=>gate.rotation.y=(i?1:-1)*-1.66*door)
 const openAmount=sm(.69,1.0,x)*(1-sm(1.18,1.57,x))
 const collapse=sm(.53,.74,x)*(1-sm(1.54,1.79,x))
 bird.visible=x<3.97&&entry>.31
 flight.getPoint(u,bird.position);bird.position.x*=mix(min(1,aspect/1.46),1,sm(1.3,1.9,x)*(1-sm(3.6,4,x)))
 bird.position.x*=1-.41*sm(3.58,4,x)*(1-sm(6,6.8,x));bird.position.y+=.083*sin(t*1.12)*(1-collapse)+(1-entry)*.86
 let journeyScale=.9-.11*sm(.34,1,x)-.42*sm(1.24,1.96,x)-.145*sm(2.51,3.62,x)
 const scale=(journeyScale+openAmount*.16)*min(1,aspect/1.12)*sm(.31,.89,entry)*(1-sm(3.57,3.94,x))
 const switchToLetter=sm(.67,.76,x)*(1-sm(1.54,1.63,x))
 bird.scale.set(scale*(1-.97*switchToLetter),scale*(1-.61*collapse),scale*(1-.4*collapse))
 let fly=sm(1.11,1.79,x)*(1-sm(3.55,4,x))
 bird.rotation.set((.06+my*.045+.12*sin(x*6)*fly)*(1-collapse),(-.32+mx*.1-1.22*fly+.21*sin(x*6)*fly)*(1-collapse),(-.048+.045*sin(t*.83)+fly*.09)*(1-collapse))
 bird.fold((1-entry)*.88+.22*fly*(1+sin(t*3+x*6))*(1-collapse),t*1.4,collapse)
 bird.visible=bird.visible&&switchToLetter<.98
 letterFold.visible=switchToLetter>.012
 if(letterFold.visible){
  letterFold.position.copy(bird.position)
  letterFold.rotation.y=0
  letterFold.scale.set(scale*switchToLetter,scale,scale*(.65+.35*openAmount)).multiplyScalar(1+letterFacing*.16)
  poseLetter(openAmount)
 }
 title.style.opacity=(1-sm(.016,.46,x))*entry;title.style.transform='translate(-50%,-50%) translateY('+(-110*lift)+'px) scale('+(1+lift*.28)+')'
 pleat(p,phase)

 for(let f of films){f.over+=((hot===f.i?1:0)-f.over)*alpha}
 let a=bell(p-1,.14,p<1?.38:.47);cinema.root.visible=a>.003&&x<3.95;cinema.root.position.set((1-sm(3.35,3.87,x))*fit*1.34,2.8-(1-a)*2.9,-11.64);cinema.root.rotation.set(-(1-a)*1.48, clamp((p-1)*3)*.23+mx*.016,0);cinema.root.scale.setScalar(fit*.657*(1+cinema.over*.027));cinema.fold((1-a)*1.54)
 const adReveal=bell(p-2,.18,.52)*(1-sm(8.08,8.43,progress))
 const reelPosition=clamp((progress-reelStart)/2)*2
 const activeReel=Math.round(reelPosition)
 const controls=$('#reel-controls')
 controls.hidden=adReveal<.96
 if(!controls.hidden){
  const counter=(activeReel+1)+' / 3'
  if($('#reel-count').textContent!==counter)$('#reel-count').textContent=counter
  $('#reel-prev').disabled=goal<reelStart+.25
  $('#reel-next').disabled=goal>reelEnd-.25
 }
 const portrait=sm(.92,1.24,aspect)
 reels.forEach((film,i)=>{
  const d=(i-reelPosition+4.5)%3-1.5
  const distance=abs(d)
  const wrap=1-sm(1.11,1.5,distance)
  const focus=1-sm(.13,1.05,distance)
  const root=film.root
  root.visible=adReveal>.005&&wrap>.04
  const shelfX=portrait*aspect*.93
  root.position.set((shelfX+d*1.93*fit)*adReveal,
   2.86-(1-adReveal)*2.7-.11*distance+film.over*.09-(1-portrait)*.32,
   -11.53-distance*.98+film.over*.23)
  root.rotation.set(-1.44*(1-adReveal),-d*.53+mx*.027,-d*.11)
  root.scale.setScalar(adReveal*fit*(.49+focus*.155+film.over*.025)*(.71+.29*wrap))
  film.fold((1-adReveal)*1.5+.15*(1-wrap))
 })
 archive.visible=p>3.32;archive.scale.setScalar(min(1.13,aspect/1.15)*(.76+.24*light));archive.rotation.y=-mx*.054;archive.position.y=2.8-1.5*(1-light)
 if(opening>=0&&abs(goal-opening-archiveStart)>.24)opening=-1
 const focusId=opening>=0?opening:skip?-1:held
 if(focusId>=0)releaseId=focusId
 const chosen=focusId>=0?focusId:unfold>0?releaseId:-1
 unfold=clamp(unfold+dt*(focusId>=0?1.32:-2.5))
 if(archive.visible)rows.forEach(({g,badge,pos,geo,n,width,rowHeight,mat},i)=>{
   let d=(i-(p-4)+10.5)%7-3.5,r=abs(d),f=sm(0,1.7,r),h=rows[i].hover=(rows[i].hover||0)+((hot===30+i?1:0)-(rows[i].hover||0))*alpha
   g.visible=badge.visible=r<3.36;g.position.set(0,-d*1.22,-r*r*.21);g.rotation.x=d*.122
   mat.opacity=light*(.99-.86*sm(0,2.05,r))*bell(r,2.1,3.25);mat.color.setHex(0x161312).lerp(accent,h)
   if(mat.userData.crease)mat.userData.crease.value=sm(.04,.86,r)*(1-h*.72)
   let fold=(.004+.059*f+.32*(1-light))*(1-h*.7)
   if(rows[i].prevFold!==fold||rows[i].prevD!==d){rows[i].prevFold=fold;rows[i].prevD=d;for(let j=0;j<=n;j++)for(let k=0;k<2;k++){let x=(j/n-.5)*width,y=(.5-k)*rowHeight;pos.setXYZ(j+k*(n+1),x*(1-.09*f),y+(j%2?1:-1)*fold*.47-d*.009*x*x,(j%2?1:-1)*fold*1.38)}
   pos.needsUpdate=true;geo.computeVertexNormals()}
   let amt=chosen===i?unfold:0
   badge.position.set(-.08-d*1.86,-d*1.21+.36+.055*sin(t+i),.58);badge.rotation.set(.13+my*.17,-.21+mx*.32,-.16+d*.39);badge.scale.setScalar((.99+.19*h)*bell(r,2,3.36)*sm(3.56,3.99,p))
   if(chosen>=0){
    mat.opacity*=1-sm(0,.54,unfold)
    if(chosen!==i)badge.scale.multiplyScalar(1-sm(0,.53,unfold))
   }
   badge.position.multiplyScalar(1-amt);badge.position.z+=amt*1.8
   badge.rotation.z+=amt*PI*.7;badge.scale.multiplyScalar(1+amt*1.6+sm(.74,1,amt)*7*(opening>=0?1:0))
   if(badge.userData.last!==amt){
    badge.userData.last=amt
    badge.userData.parts.forEach(({attr,base,target,ob},j)=>{
     let m=sm(j%3*.07,.84,amt)
     for(let k=0;k<9;k++)attr.array[k]=mix(base[k],target[k],m)
     attr.needsUpdate=true;ob.geometry.computeVertexNormals()
    })
   }
 })
 const chapter=x>=6.7?4:progress>=5.46?3:progress>=3.68?2:1
 const label=nextPrompt(progress,x)
 const archiveIndex=1+max(0,Math.round(x-7))
 if(lastIndex!==label+chapter+archiveIndex){
  lastIndex=label+chapter+archiveIndex
  document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('active',+el.dataset.to===(chapter===4?archiveStart:chapter>=2?4:0)))
  $('#number').textContent=chapter===4?'0'+archiveIndex+'　/　07':'0'+chapter+'　/　04'
  $('#next span').textContent=label;$('#next').setAttribute('aria-label',label)
 }
 $('#track div').style.transform='scaleX('+(.04+.96*progress/end)+')'
 renderer.shadowMap.enabled=x<6.89;marginArt(x,t);pondPass(x);renderer.render(scene,camera);narrate(x,exhibit)
 previewFilm(active&&!screeningActive&&!exhibit&&(x<4||x>=7||abs(x-5)<.21)?pick():-1);canvas.style.cursor=hot>=0?'pointer':'default'
 if(opening>=0&&unfold>=1){let id=opening;opening=-1;unfold=0;showWall(id)}
 if(!manual){manual=1;$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),750)}
}
requestAnimationFrame(draw)
