(()=>{
const wheel=document.querySelector('#objects .wheel'),cover=document.querySelector('.cover .relic')
if(!wheel&&!cover)return
const {sin,cos,PI,hypot}=Math,T=2*PI
const wood=[164,119,78,1],iron=[93,86,78,2],salt=[244,237,221,3],linen=[180,143,98,4]
// Seeded value noise anchored in object space
const field=new Float32Array(65536)
let seed=731
for(let i=0;i<field.length;i++){seed=Math.imul(seed,1664525)+1013904223|0;field[i]=seed/2147483648}
function noise(x,y){
 let a=Math.floor(x),b=Math.floor(y),k=(a+b*257)&65535
 x-=a;y-=b;x*=x*(3-2*x);y*=y*(3-2*y)
 return (field[k]*(1-x)+field[(k+1)&65535]*x)*(1-y)+(field[(k+257)&65535]*(1-x)+field[(k+258)&65535]*x)*y
}
function mesh(id){
 const triangles=[]
 function face(a,b,c,d,m){triangles.push([a,b,c,m],[a,c,d,m])}
 function ring(profile,m,n=40,warp=(p)=>p){
  const rows=profile.map(([y,r])=>Array.from({length:n},(_,i)=>{
   let a=i*T/n
   return warp([r*sin(a),y,r*cos(a)],a)
  }))
  for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
   let k=(i+1)%n,p=rows[j-1],q=rows[j]
   face(p[i],p[k],q[k],q[i],m)
  }
 }
 function box(x,y,z,w,h,d,m,a=0,b=0){
  const v=Array.from({length:8},(_,i)=>{
   let X=i&1?w:-w,Y=i&2?h:-h,Z=i&4?d:-d,U=X*cos(a)-Y*sin(a)
   return [x+U*cos(b)+Z*sin(b),y+X*sin(a)+Y*cos(a),z+Z*cos(b)-U*sin(b)]
  })
  for(let [i,j,k,l] of [[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]])face(v[i],v[j],v[k],v[l],m)
 }
 function bead(x,y,z,r,m){
  ring([[-r,0],[-.65*r,.8*r],[0,r],[.65*r,.8*r],[r,0]],m,9,([a,b,c])=>[a+x,b+y,c+z])
 }
 if(id===0||id===1){
  let pipe=!id,r=pipe?.43:.61,lo=pipe?-.92:-.79,hi=pipe?.92:.28
  ring([[lo,pipe?.24:0],[lo,r-.09],[hi,r],[hi,r-.095],[lo+.08,pipe?.24:r-.17],[lo+.08,pipe?.24:0],[lo,pipe?.24:0]],wood,96,
   ([x,y,z],a)=>{
    const d=pipe?1+.038*sin(5*a)+.014*cos(12*a):1+.012*cos(16*a)
    return [x*d,y+(pipe?.036*sin(7*a)+.015*cos(11*a):.008*noise(Math.floor(a*16/T),9)),z*d]
   })
  for(let y of [lo+.11,hi-.18]){
   let s=r-.09*(hi-y)/(hi-lo)+.018
   ring([[y,s-.048],[y,s],[y+.006,s+.006],[y+.081,s+.013],[y+.088,s+.01],[y+.088,s-.048]],iron,72)
   for(let j=0;j<12;j++){
    const a=j*T/12+.15
    bead((s+.009)*sin(a),y+.043,(s+.009)*cos(a),.019,iron)
   }
  }
  if(!pipe){
   for(let i=0;i<24;i++){
    let a=(i+.5)*PI/24
    box(.63*cos(a),.12+.63*sin(a),0,.049,.024,.035,iron,a+PI/2)
   }
   ring([[-.21,0],[-.21,.049],[-.19,.069],[-.15,.069],[-.13,.061],[0,.068],[.13,.061],[.15,.069],[.19,.069],[.21,.049],[.21,0]],wood,22,([x,y,z])=>[y,.745+x,z])
   for(let s of [-1,1])bead(s*.638,.116,0,.069,iron)
  }
 }else if(id===2){
  box(0,-.17,0,.78,.045,.53,iron)
  for(let s of [-1,1]){
   box(0,-.02,s*.51,.78,.18,.025,iron)
   box(s*.76,-.02,0,.022,.18,.5,iron)
   box(s*.92,.1,0,.024,.024,.18,iron)
   for(let t of [-1,1])box(s*.85,.1,t*.16,.09,.024,.025,iron)
  }
  for(let i=0;i<190;i++){
   let x=.65*sin(i*7.01),z=.39*cos(i*4.178),r=.012+.025*(1+sin(i*7.67))
   box(x,-.106+.115*Math.exp(-6*(x*x+z*z)),z,r,r*.73,r,salt,i,.2*i)
  }
  for(let t of [-1,1]){
   box(0,.155,t*.51,.8,.013,.036,iron)
   box(t*.76,.155,0,.038,.013,.51,iron)
   for(let j=-3;j<=3;j++)bead(j*.215,.066,t*.534,.021,iron)
  }
 }else if(id===3){
  ring([[-.59,0],[-.59,.05],[.79,.054],[.88,.085],[.95,.069],[.96,0]],wood,18)
  ring([[-.97,0],[-.95,.29],[-.86,.36],[-.28,.34],[-.17,.23],[-.08,.057]],wood,28,([x,y,z])=>[x,y,z*.17+x*x*.51])
 }else if(id===4){
  for(let [x,y,z,r,a,b] of [[0,.09,0,.44,.28,.45],[-.42,-.22,.13,.29,-.34,.1],[.4,-.17,.18,.26,.45,-.3],[.08,.48,-.1,.23,-.16,.5],[-.23,.12,.43,.21,.65,.1],[.1,-.38,.42,.2,.23,.7],[-.31,-.34,-.38,.24,.3,.2],[.4,.15,-.32,.19,.4,.6]])box(x,y,z,r,r,r,salt,a,b)
  for(let i=1;i<=38;i++){
   const a=i*2.399,r=.043+.034*cos(i*31.7)
   box(.58*cos(a),-.28+.16*sin(i*2),.49*sin(a),r,r,r,salt,i*.23,i*.7)
  }
 }else{
  const shape=[[-.81,0],[-.81,.39],[-.77,.52],[-.68,.61],[-.55,.65],[-.36,.66],[-.17,.648],[.02,.604],[.17,.55],[.29,.456],[.39,.33],[.48,.21],[.54,.166],[.59,.18],[.69,.258],[.785,.31],[.797,.29],[.59,.11],[.57,0]]
  ring(shape,linen,96,([x,y,z],a)=>{
   let folds=sin(11*a+y*2)+.55*cos(17*a-y*4)+.48*sin(6*a+y)
   let r=1+(.016+.16*Math.pow(Math.max(0,y+.23),3))*folds+.034*cos(4*a+y*2)+.018*sin(9*a+y*8)+.018*cos(26*y+sin(a*4)*2)
   return [x*r,y+.024*sin(5*a)+.013*sin(9*a+3*y),z*r*.9]
  })
  for(let i=0;i<4;i++)ring([[.47+i*.033,.159],[.484+i*.033,.233-i*.009],[.514+i*.033,.213-i*.009],[.52+i*.033,.155]],wood)
  for(let j=0;j<2;j++)for(let i=0;i<14;i++)bead(.15-.009*i,.53-i*(.025+j*.007),.183+i*.027,.026,wood)
 }
 return triangles
}
function model(host,id){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 const size=wheel?320:480
 const buffers=[wheel?136:258,size].map(n=>{
  const frame=ctx.createImageData(n,n)
  return {n,frame,pixels:frame.data,depth:new Float32Array(n*n)}
 })
 canvas.width=canvas.height=size
 canvas.style.cssText='width:100%;height:100%;display:block;pointer-events:none'
 canvas.setAttribute('aria-hidden','true')
 host.append(canvas)
 const preview=new Image()
 preview.alt='';preview.src=new URL('front'+id+'.webp',document.currentScript.src).href
 preview.style.cssText='width:100%;height:100%;display:block;object-fit:contain;pointer-events:none'
 host.append(preview);canvas.style.display='none'
 function reveal(){preview.remove();canvas.style.display='block'}
 preview.onerror=reveal
 host.addEventListener('modelready',reveal,{once:true})
 host.style.cssText+=';background-image:none;rotate:none;'
 const faces=mesh(id)
 canvas.style.filter='drop-shadow(0 5px 4px #27180438)' 
 return (angle,still=true)=>{
  const {n,frame,pixels,depth}=buffers[still?1:0]
  if(canvas.width!==n)canvas.width=canvas.height=n
  const a=angle+[.4,-.52,.47,-.14,.33,.2][id],b=(id===2?.64:.32)+(inspect>=0?pitch:.28*sin(angle)),c=[-.54,.14,.08,.56,-.1,-.13][id]
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c)
  function project([x,y,z]){
   let u=x*ca+z*sa,v=z*ca-x*sa,h=y*cb-v*sb,d=y*sb+v*cb,k=n*.435/(1-d*.12)
   return [n/2+k*(u*cc-h*sc),n/2-k*(u*sc+h*cc),d]
  }
  pixels.fill(0);depth.fill(-10)
  for(const [A,B,C,m] of faces){
   let [x,y,z]=project(A),[u,v,w]=project(B),[p,q,r]=project(C)
   const left=Math.max(0,Math.ceil(Math.min(x,u,p))),right=Math.min(n-1,Math.floor(Math.max(x,u,p))),top=Math.max(0,Math.ceil(Math.min(y,v,q))),bottom=Math.min(n-1,Math.floor(Math.max(y,v,q)))
   u-=x;v-=y;w-=z;p-=x;q-=y;r-=z
   const det=u*q-v*p
   if(Math.abs(det)<.001)continue
   let nx=(v*r-w*q)*n*.435/det,ny=(w*p-u*r)*n*.435/det,len=hypot(nx,ny,1)
   const light=(-.52*nx-.74*ny+.42)/len,kind=m[3]
   let l=.32+.89*Math.max(0,light)+.15/len
   if(kind===3)l=.62+.5*Math.max(0,light)+.16*(1-1/len)
   const shine=Math.pow(Math.max(0,(-.31*nx-.4*ny+.85)/len),20)*(kind===2?164:kind===3?72:22)
   for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
    const s=((i-x)*q-(j-y)*p)/det,t=((j-y)*u-(i-x)*v)/det
    if(s<-.00001||t<-.00001||s+t>1.00001)continue
    let at=j*n+i,d=z+s*w+t*r
    if(d<=depth[at])continue
    depth[at]=d
    const X=A[0]+s*(B[0]-A[0])+t*(C[0]-A[0]),Y=A[1]+s*(B[1]-A[1])+t*(C[1]-A[1]),Z=A[2]+s*(B[2]-A[2])+t*(C[2]-A[2])
    const U=X+.61*Z,V=Y-.46*Z
    const fine=noise(U*173,V*173),patch=noise(U*10,V*10)
    let grain=.073*fine+.06*patch,spec=shine,shade=l
    if(kind===1){
     let phi=Math.atan2(X,Z),h=id===1&&Y>.62?X:Y
     let u=id<2&&Y<.62?phi*.58:id===3?X+.3*Z:U
     const warp=u+.012*noise(u*7,h*3)+.007*noise(u*16,h*5)
     grain+=.17*noise(warp*61,h*4)+.13*noise(warp*205,h*11)+.09*noise(warp*22,h*2)
     if(id===1&&Y<.4){
      const f=phi*16/T,board=Math.floor(f),edge=f-board
      grain+=.16*noise(board,2)+(edge<.024?-.42:edge<.048?.19:0)
     }
     if(id<2){
      let radius=Math.sqrt(X*X+Z*Z)
      if(radius<(id?.61-.09*(.28-Y)/1.07-.045:.43-.09*(.92-Y)/1.84-.045)&&Y<(id?.279:.9))shade*=.31+.52*Math.max(0,1-((id?.28:.92)-Y)*2)
      if(Math.abs(Y-(id?-.59:-.72))<.035||Math.abs(Y-(id?.095:.74))<.025)shade*=.68
      if(!id)grain+=.16*noise(phi*38,h*4)
      if(Math.abs(ny/len)>.76)grain+=.09*sin(231*radius+patch*3)
     }
    }else if(kind===2){
     const rust=Math.max(0,patch+fine*.34-.32)
     grain+=rust*.42+.105*fine+.062*noise(U*54,V*54)
     spec+=Math.pow(Math.max(0,1-1/len),3)*73+Math.pow(Math.max(0,1-Math.abs(nx/len+.39)*4),3)*51
     if(id===2)shade+=.14*noise(U*4,V*5)
    }else if(kind===4){
     let a=Math.atan2(X,Z)
     grain+=.066*sin(Y*367+patch*4)+.065*cos(a*188+Y*15)+.09*fine+.046*noise(a*47,Y*5)
     shade*=.93+.18*cos(a*11+Y*2)*Math.max(0,Y+.45)
     if(Y>.435&&Y<.62)shade*=.61
    }else{
     
     grain+=.045*noise(U*37,V*37)+.067*noise(U*6,V*6)
     spec+=Math.max(0,fine-.73)*96+Math.pow(1-1/len,2)*97
     if(id===4)spec+=Math.max(0,1-Math.min(s,t)*60)*28
    }
    at*=4
    for(let k=0;k<3;k++)pixels[at+k]=m[k]*shade*(1+grain)+spec+(kind===3?0:k*4)
    pixels[at+3]=255
   }
  }
  // Soft contact shadows and highlights at exposed edges
  for(let j=2;j<n-2;j++)for(let i=2;i<n-2;i++){
   let k=j*n+i,z=depth[k]
   if(z===-10)continue
   let occ=0,rim=0
   for(let step of [2,n>>5]){
    if(i<step||i>=n-step||j<step||j>=n-step)continue
    for(let off of [-step,step,-step*n,step*n]){
     let dz=depth[k+off]-z
     if(dz>.015)occ+=Math.min(.11,dz*.65)
     if(step===2&&off<0&&dz<-.12)rim+=27
    }
   }
   for(let c=k*4;c<k*4+3;c++)pixels[c]=pixels[c]*(1-occ*.72)+rim
  }
  ctx.putImageData(frame,0,0)
 }
}
const draw=wheel?[...wheel.querySelectorAll('.artifact')].map(model):[model(cover,document.querySelector('#event')?4:1)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let gpu=null,current=0,target=0,raf=0
function tick(){
 current+=(target-current)*.24
 if(Math.abs(target-current)<.005)current=target
 if(gpu)gpu(current,current===target);else draw.forEach(fn=>fn?.(current,current===target))
 raf=current===target?0:requestAnimationFrame(tick)
}
function update(){
 if(inspect>=0)return
 const box=(wheel||cover.parentNode).getBoundingClientRect()
 if(box.bottom<0||box.top>innerHeight){cancelAnimationFrame(raf);raf=0;return}
 target=reduced.matches?0:T*(wheel?(innerHeight/2-box.top-box.height/2)/(.82*innerHeight):Math.min(1,Math.max(0,-box.top/(box.height*.68))))
 if(!raf)raf=requestAnimationFrame(tick)
}
let inspect=-1,yaw=0,pitch=0,zoom=1,viewer
if(wheel){
 const root=wheel.closest('#objects')
 const stage=document.createElement('div')
 stage.className='inspect3d'
 stage.innerHTML='<canvas tabindex="0" role="img"></canvas><p>Потяните, чтобы повернуть</p>'
 root.insertBefore(stage,root.querySelector('.story'))
 viewer=stage.querySelector('canvas')
 const ctx=viewer.getContext('2d')
 let pending=0,settle=0,drag=null,speed=0,coast=0
 function paint(still=true){
  if(inspect<0)return
  if(gpu)gpu(yaw,still)
  else draw[inspect](yaw,still)
  const src=wheel.querySelectorAll('canvas')[inspect]
  if(viewer.width!==src.width)viewer.width=viewer.height=src.width
  ctx.clearRect(0,0,viewer.width,viewer.height)
  ctx.drawImage(src,0,0)
  viewer.style.transform='scale('+zoom+')'
 }
 function request(){
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;paint(false)})
  clearTimeout(settle);settle=setTimeout(()=>paint(),150)
 }
 function reset(){cancelAnimationFrame(coast);speed=yaw=pitch=0;zoom=1;paint()}
 function change(f){zoom=Math.max(.72,Math.min(1.48,zoom*f));request()}
 viewer.onpointerdown=e=>{
  if(e.button!==0||drag)return
  cancelAnimationFrame(coast);speed=0
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp}
  viewer.setPointerCapture(e.pointerId)
 }
 viewer.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const factor=5/viewer.clientWidth,dx=(e.clientX-drag.x)*factor
  speed=Math.max(-.13,Math.min(.13,dx*16/Math.max(8,e.timeStamp-drag.time)))
  yaw+=dx;pitch+=(e.clientY-drag.y)*factor
  drag.x=e.clientX;drag.y=e.clientY;drag.time=e.timeStamp;request()
 }
 function drift(){
  if(inspect<0||drag||Math.abs(speed)<.002)return
  yaw+=speed;speed*=.89;request();coast=requestAnimationFrame(drift)
 }
 viewer.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return
  if(e.timeStamp-drag.time>85)speed=0
  drag=null;if(!reduced.matches)drift()
 }
 viewer.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return
  e.stopPropagation();e.preventDefault();cancelAnimationFrame(coast)
  if(e.key==='Home')return reset()
  if(e.key==='+')return change(1.18)
  if(e.key==='-')return change(.85)
  yaw+=e.key==='ArrowRight'?.24:e.key==='ArrowLeft'?-.24:0
  pitch+=e.key==='ArrowDown'?.24:e.key==='ArrowUp'?-.24:0
  request()
 }
 function sync(){
  const item=root.querySelector('.chosen')
  const id=root.classList.contains('open')&&item?Number(item.dataset.index)-1:-1
  if(inspect===id)return
  drag=null;inspect=id;cancelAnimationFrame(raf);raf=0;reset()
  if(id<0){if(gpu)gpu(current,true);else draw.forEach(fn=>fn(current));update();return}
  viewer.setAttribute('aria-label',item.dataset.name+'. Вращайте мышью, пальцем или клавишами со стрелками')
  if(!reduced.matches)viewer.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:420})
 }
 new MutationObserver(sync).observe(root,{attributes:true,subtree:true,attributeFilter:['class']})
 root.addEventListener('renderready',()=>paint())
 sync()
}

draw.forEach(fn=>fn?.(0))
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
reduced.addEventListener('change',update)
update()
const base=new URL('.',document.currentScript.src)
function load(name){return new Promise((ok,fail)=>{const t=document.createElement('script');t.src=new URL(name,base);t.onload=ok;t.onerror=fail;document.head.append(t)})}
let assets
async function start(){
 await Promise.all([load('three.min.js').then(()=>load('GLTFLoader.js')),load('museum-materials.js')])
 assets=window.saltMaterials
 await upgrade()
}
async function upgrade(){
 const T=window.THREE
 if(!T||!T.GLTFLoader)return
 const surface=document.createElement('canvas'),gl=surface.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return
 const renderer=new T.WebGLRenderer({canvas:surface,context:gl,alpha:true,antialias:true})
 renderer.outputEncoding=T.sRGBEncoding
 renderer.setClearColor(0,0)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.05,30)
 camera.position.z=4.5
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.03
 scene.add(new T.HemisphereLight(0xfff6e8,0x806a56,.32))
 const key=new T.DirectionalLight(0xfff1de,1.35)
 key.position.set(-3,4,3);scene.add(key)
 const rim=new T.DirectionalLight(0xffedcd,1.32)
 rim.position.set(3,3,-4);scene.add(rim)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.1,far:10})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.normalBias=.007;key.shadow.bias=-.00015;key.shadow.radius=3
 try{
  await load('studio.js')
  const env=await new T.RGBELoader().loadAsync(window.studioHDR)
  env.mapping=T.EquirectangularReflectionMapping
  const filter=new T.PMREMGenerator(renderer)
  scene.environment=filter.fromEquirectangular(env).texture
  filter.dispose();env.dispose();delete window.studioHDR
 }catch(e){console.warn('Studio',e)}
 const loader=new T.TextureLoader()
 async function texture(name,normal){
  const t=await loader.loadAsync(assets[name+(normal?'nor_gl':'Diffuse')])
  t.wrapS=t.wrapT=T.RepeatWrapping
  if(!normal)t.encoding=T.sRGBEncoding
  return t
 }
 const materials={}
 await Promise.all(['rough_wood','bark_brown_01','hessian_230','rusty_metal_02'].map(async name=>{
  const [map,normalMap]=await Promise.all([texture(name,false),texture(name,true)])
  const metal=name.startsWith('rust')
  materials[name]=new T.MeshStandardMaterial({map,normalMap,color:metal?0x635c55:name==="bark_brown_01"?0x957c67:0xd9d3cb,side:T.DoubleSide,roughness:metal?.5:.84,metalness:metal?.32:0,normalScale:new T.Vector2(.56,.56)})
 }))
 const saltMat=new T.MeshPhysicalMaterial({color:0x8c877f,roughness:.22,clearcoat:.6,transparent:true,opacity:.81,side:T.DoubleSide})
 const mineral=document.createElement('canvas')
 mineral.width=mineral.height=256
 const g=mineral.getContext('2d')
 g.fillStyle='#efece5';g.fillRect(0,0,256,256)
 for(let i=0;i<4500;i++){
  const x=(i*127.123)%256,y=(i*197.719)%256
  g.fillStyle=i%3?'#ffffff98':'#776e5c4d'
  g.fillRect(x,y,1+Math.abs(Math.sin(i))*2,i%17?1:7)
 }
 for(let i=0;i<16;i++){g.strokeStyle='#ada38b40';g.strokeRect(8+i*7,8+i*7,240-i*14,240-i*14)}
 saltMat.map=new T.CanvasTexture(mineral)
 saltMat.bumpMap=saltMat.map;saltMat.bumpScale=.009
 const gltf=await new Promise((ok,fail)=>new T.GLTFLoader().parse(assets.bucket,'',ok,fail))
 const scans={}
 await Promise.all((wheel?[0,3,4,5]:document.querySelector('#event')?[4]:[]).map(async id=>{
  try{
   await load('scan'+id+'.js')
   let raw=atob(window['scan'+id])
   const bytes=new Uint8Array(raw.length)
   for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j)
   delete window['scan'+id]
   const file=await new Promise((ok,fail)=>new T.GLTFLoader().parse(bytes.buffer,'',ok,fail))
   const group=new T.Group()
   group.add(file.scene)
   if(id===4)file.scene.traverse(n=>{if(n.isMesh){n.material.color.setHex(0xb3b6ba);n.material.roughness=.38}})
   const size=new T.Box3().setFromObject(group).getSize(new T.Vector3())
   if(id===0)group.rotation.set(1.7,0,Math.PI/2,'ZXY');if(id===3)group.rotation.set(1.24,.72,-.55)
   scans[id]=group
  }catch(e){console.warn('Scan unavailable',id,e)}
 }))
 function logModel(obj){
  const inner=materials.rough_wood.clone(),bark=materials.bark_brown_01.clone()
  bark.color.setHex(0x887364);inner.color.setHex(0x976a42)
  function lathe(profile,mat){
   const geom=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),128)
   const pos=geom.attributes.position,uv=geom.attributes.uv
   for(let i=0;i<pos.count;i++){
    const a=uv.getX(i)*Math.PI*2,y=pos.getY(i)
    let k=1+.035*Math.sin(5*a+y*.25)+.028*Math.cos(9*a)+.013*Math.sin(37*a+y)
    pos.setXYZ(i,pos.getX(i)*k,y+.009*Math.sin(7*a)+.004*Math.sin(18*a),pos.getZ(i)*k)
    uv.setXY(i,uv.getX(i)*1.3,uv.getY(i))
   }
   const color=[]
   for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),a=Math.atan2(pos.getX(i),pos.getZ(i)),r=Math.hypot(pos.getX(i),pos.getZ(i))
    let l=1
    if(mat===inner)l=.075+.93*Math.pow(Math.min(1,Math.abs(y)/.82),4)
    if(mat===bark){
     const dist=Math.min(Math.abs(y+.53),Math.abs(y-.52))
     l=.78+.17*Math.sin(a*7)+.07*Math.sin(a*13)
     l*=.5+.5*Math.min(1,dist*11)
    }
    if(r<.48&&Math.abs(y)>.77&&mat!==inner&&mat!==bark){
     uv.setXY(i,.48+pos.getX(i),.48+pos.getZ(i))
     l=.79+.1*Math.sin(r*265+Math.sin(a*5)*1.5)
    }
    color.push(l,l,l)
   }
   mat.vertexColors=true
   geom.setAttribute('color',new T.Float32BufferAttribute(color,3))
   geom.computeVertexNormals();obj.add(new T.Mesh(geom,mat))
  }
  const wall=[[.46,-.82]]
  for(let i=0;i<=54;i++){
   const y=-.79+1.57*i/54
   wall.push([.49+.009*Math.sin(y*5)+.004*Math.sin(y*16),y])
  }
  wall.push([.467,.8]);lathe(wall,bark)
  lathe([[.32,.8],[.31,.75],[.305,.64],[.30,.42],[.29,.17],[.3,-.48],[.31,-.68],[.31,-.82]],inner)
  for(const sign of [-1,1]){
   const end=materials.rough_wood.clone();end.color.setHex(0xc69b69)
   lathe([[.31,sign*.79],[.32,sign*.8],[.46,sign*.806],[.47,sign*.795]],end)
  }
  const band=materials.rusty_metal_02.clone();band.color.setHex(0x635955)
  for(const y of [-.57,.48])lathe([[.47,y],[.509,y],[.514,y+.008],[.514,y+.075],[.509,y+.082],[.47,y+.082]],band)
 }
 function saltBed(obj){
  const geo=new T.PlaneGeometry(1.46,.96,100,64)
  const pos=geo.attributes.position,colors=[]
  let seed=341
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function height(x,z){return -.045+.295*Math.exp(-5*(x+.08)**2-10*z*z)+.045*Math.sin(x*11+z*8)*Math.cos(5*z)}
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getY(i),h=height(x,z)
   pos.setZ(i,h+rnd()*.021)
   const l=.32+h*.45+rnd()*.18
   colors.push(l,l*.975,l*.92)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  const bed=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.71}))
  bed.rotation.x=-Math.PI/2;obj.add(bed)
  const crystals=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0xd3cbc0,roughness:.29}),850)
  const t=new T.Object3D()
  for(let i=0;i<850;i++){
   let x=(rnd()-.5)*1.41,z=(rnd()-.5)*.92
   t.position.set(x,height(x,-z)+.009,z);t.rotation.set(rnd(),rnd(),rnd())
   t.scale.setScalar(.005+rnd()*.023);t.updateMatrix();crystals.setMatrixAt(i,t.matrix)
  }
  obj.add(crystals)
 }
 function cord(obj){
  const mat=new T.MeshStandardMaterial({color:0x68432a,roughness:.97})
  const strand=points=>obj.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),64,.015,8,false),mat))
  for(let s of [-1,1]){
   strand([[0,.53,.205],[s*.17,.65,.26],[s*.32,.56,.27],[s*.19,.51,.28],[0,.53,.205]])
   strand([[0,.53,.205],[s*.07,.45,.29],[s*.1,.33,.41],[s*.15,.22,.52],[s*.18,.12+s*.055,.6]])
  }
 }

 function halite(obj){
  const vs=`
  varying vec2 faceUV;
  varying vec3 viewN,eye;
  void main(){
   vec4 pos=modelViewMatrix*vec4(position,1.);
   faceUV=uv;viewN=normalMatrix*normal;eye=-pos.xyz;
   gl_Position=projectionMatrix*pos;
  }`
  const fs=`
  varying vec2 faceUV;
  varying vec3 viewN,eye;
  uniform float seed;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float noise(vec2 p){
   vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  void main(){
   vec3 N=normalize(viewN),V=normalize(eye);
   vec2 p=faceUV, q=p+seed;
   float n=noise(q*5.)*.46+noise(q*16.)*.27+noise(q*45.)*.17+noise(q*123.)*.10;
   vec2 d=min(p,1.-p);
   float rim=min(d.x,d.y);
   float border=1.-smoothstep(.001,.012,rim);
   float grit=hash(floor(q*350.));
   float frost=smoothstep(.52,.75,n+.21*grit)+.32*(1.-smoothstep(.0,.08,rim));
   vec3 R=reflect(-V,N);
   float reflection=smoothstep(.53,.58,abs(R.x+.18*R.y))*.3+.34*smoothstep(.35,.47,R.y);
   float f=1.-abs(dot(N,V));
   float light=dot(N,normalize(vec3(-.6,.86,.37)));
   float inside=0.;
   for(int i=1;i<=5;i++){
    float layer=float(i);
    vec2 h=(p-.5)*(1.+layer*.12)+.5+.065*layer*R.xy;
    float edge=max(abs(h.x-.5),abs(h.y-.5));
    float crack=abs(edge-.44+.009*noise(h*23.+seed));
    inside+=.085*(1.-smoothstep(.0,.018,crack))+.043*step(edge,.44);
   }
   float stria=sin(167.*q.y+noise(q*8.)*2.)*sin(q.y*32.)*.034;
   float l=.33+.24*light+.16*n+reflection*.48+inside+stria+.055*grit;
   vec3 col=mix(vec3(.74,.786,.81),vec3(1.,.992,.94),clamp(l,0.,1.))*l;
   col=mix(col,vec3(1.,.99,.96),clamp(.46*frost+.29*f+.73*border,0.,1.));
   col+=.24*smoothstep(.92,.99,grit)*frost;
   gl_FragColor=vec4(col,clamp(.62+.31*frost+.28*border+.24*f,.5,.98));
  }`
  const geo=new T.BoxGeometry(1,1,1,24,24,24)
  const pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const v=new T.Vector3().fromBufferAttribute(pos,i),b=v.clone().clampScalar(-.467,.467)
   const k=.026+.007*Math.sin(v.x*85+v.y*51+v.z*153)
   v.sub(b).normalize().multiplyScalar(k).add(b)
   pos.setXYZ(i,v.x,v.y,v.z)
  }
  const smallGeo=new T.BoxGeometry();let seed=5
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function grow(x,y,z,r,a,b,c){
   const mat=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{seed:{value:rnd()*19}},transparent:true,depthWrite:false})
   const cube=new T.Mesh(r<.26?smallGeo:geo,mat)
   cube.position.set(x,y,z);cube.scale.setScalar(r);cube.rotation.set(a,b,c);obj.add(cube)
  }
  grow(.08,.26,-.04,.83,.14,.34,-.16)
  grow(-.39,-.08,.12,.58,.21,-.37,.19)
  grow(.36,-.16,.27,.54,.12,.28,-.24)
  grow(-.08,-.28,.45,.37,.11,-.16,.07)
  grow(.49,.04,-.23,.36,.15,.13,.03)
  grow(-.21,-.12,-.42,.51,-.14,.28,.16)
  grow(-.27,.28,-.32,.37,.05,.22,.11)
  for(let i=0;i<97;i++){
   const a=rnd()*6.283,h=rnd(),r=.25+.42*Math.sqrt(h)
   grow(r*Math.sin(a),-.42+.29*(1.-h)+.13*rnd(),r*Math.cos(a),.035+.125*rnd(),rnd()*.59,rnd()*.85,rnd()*.56)
  }
 }


 const hosts=wheel?[...wheel.querySelectorAll('.artifact')]:[cover]
 const models=hosts.map((host,index)=>{
  const id=wheel?index:document.querySelector('#event')?4:1
  const obj=new T.Group()
  if(id===0){logModel(obj)}else if(scans[id]){
   const asset=scans[id]
   const bounds=new T.Box3().setFromObject(asset)
   const center=bounds.getCenter(new T.Vector3())
   asset.position.sub(center)
   obj.add(asset)
   obj.scale.setScalar((id===4?1.17:id===5?1.18:1.28)/bounds.getBoundingSphere(new T.Sphere()).radius)
   if(id===4){
    const base=obj.scale.x
    obj.scale.setScalar(1.13)
    asset.scale.multiplyScalar(base*.67)
    asset.position.multiplyScalar(base*.67)
    asset.position.y-=.16
    halite(obj)
   }
   host.dataset.scan=id
  }else if(id===1){
   const b=new T.Box3().setFromObject(gltf.scene),center=b.getCenter(new T.Vector3()),size=b.getSize(new T.Vector3())
   gltf.scene.position.sub(center);obj.add(gltf.scene);obj.scale.setScalar(1.89/Math.max(size.x,size.y,size.z))
  }else{
   if(id===2){
    saltBed(obj)
    const edge=new T.MeshStandardMaterial({color:0x797064,metalness:.91,roughness:.36})
    const line=(x,y,z,dx,dz)=>{
     const bar=new T.Mesh(new T.CylinderGeometry(.009,.009,Math.hypot(dx,dz),12),edge)
     bar.rotation.set(dz?Math.PI/2:0,0,dx?Math.PI/2:0);bar.position.set(x,y,z);obj.add(bar)
    }
    for(const side of [-1,1]){
     line(0,.168,.534*side,1.58,0);line(.786*side,.168,0,0,1.07)
     for(let i=-3;i<=3;i++){
      const stud=new T.Mesh(new T.SphereGeometry(.019,12,8),edge)
      stud.position.set(i*.215,.066,side*.541);obj.add(stud)
     }
    }
    materials.rusty_metal_02.color.setHex(0x555458)}
   if(id===5){cord(obj);materials.hessian_230.color.setHex(0xb19372)}
   const grouped=new Map()
   for(const [a,b,c,m] of mesh(id)){
    if(id===2&&m===salt)continue
    const mat=m===salt?saltMat:m===linen?materials.hessian_230:m===iron?materials.rusty_metal_02:id===0?materials.bark_brown_01:materials.rough_wood
    if(!grouped.has(mat))grouped.set(mat,{pos:[],uv:[]})
    const {pos,uv}=grouped.get(mat)
    let ref=Math.atan2(a[0],a[2])/Math.PI/2
    for(const v of [a,b,c]){
     const [x,y,z]=v
     if(id===5&&m===linen){
      const theta=Math.atan2(x,z)
      let k=1+.055*Math.sin(8*theta+y*4)+.034*Math.cos(13*theta-y*5)+.055*Math.cos(14*y+theta*2)*Math.sin(3*theta)
      pos.push(x*k+.046*y,y,z*k)
     }else pos.push(x,y,z)
     let u=Math.atan2(x,z)/Math.PI/2
     u+=Math.round(ref-u)
     if(id===4)uv.push(x+z,y+z*.37);else if(id===2)uv.push(x+y*.4,z+y)
     else if(id===3)uv.push(y*.72,x+z)
     else uv.push(u*(id===5?4:2),y*(id===5?1.6:1))
    }
   }
   for(const [mat,{pos,uv}] of grouped){
    const geom=new T.BufferGeometry()
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geom.computeVertexNormals()
    if(id===5||id===3||id===0){
     const n=geom.attributes.normal,acc=new Map(),keys=[]
     for(let k=0;k<n.count;k++){
      const key=pos.slice(3*k,3*k+3).map(v=>v.toFixed(5)).join(',')
      keys.push(key)
      const normal=new T.Vector3().fromBufferAttribute(n,k)
      if(!acc.has(key))acc.set(key,new T.Vector3())
      acc.get(key).add(normal)
     }
     keys.forEach((key,k)=>{
      const v=acc.get(key).normalize()
      if(v.lengthSq()>.1)n.setXYZ(k,v.x,v.y,v.z)
     })
    }
    obj.add(new T.Mesh(geom,mat))
   }
  }
  if(id===0&&scans[0]&&wheel){
   const old=obj.children.slice(),asset=scans[0],bounds=new T.Box3().setFromObject(asset)
   asset.position.sub(bounds.getCenter(new T.Vector3()))
   asset.scale.setScalar(1.1/bounds.getBoundingSphere(new T.Sphere()).radius)
   asset.position.multiplyScalar(asset.scale.x)
   const stage=wheel.closest('#objects').querySelector('.inspect3d')
   const toggle=document.createElement('button')
   toggle.className='pipe-view';toggle.type='button';toggle.textContent='Показать подлинный фрагмент'
   stage.append(toggle)
   let real=false
   toggle.onclick=()=>{
    real=!real;obj.clear();if(real)obj.add(asset);else obj.add(...old)
    toggle.textContent=real?'Показать целую трубу':'Показать подлинный фрагмент'
    wheel.closest('#objects').dispatchEvent(new Event('renderready'))
   }
  }
  const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d')
  obj.traverse(n=>{
   if(!n.isMesh)return
   n.castShadow=n.receiveShadow=!n.material.isShaderMaterial
   if(n.material.isMeshStandardMaterial){
    n.material.envMapIntensity=id===4?.63:.54
    if(id===5){
     n.material.roughness=.86
     n.material.color.setHex(0xbba58e)
     n.material.normalScale.set(1.7,1.7)
     n.material.onBeforeCompile=shader=>{
      shader.uniforms.weave={value:materials.hessian_230.map}
      shader.fragmentShader='uniform sampler2D weave;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
       vec3 strand=texture2D(weave,vUv*3.1).rgb;
       float l=dot(strand,vec3(.333));
       diffuseColor.rgb*=clamp(.37+l*2.7,.32,1.47);`)
     }
    }
    if(id===2&&n.material.map){n.material.metalness=.78;n.material.roughness=.39;n.material.envMapIntensity=1.2}
   }
   if(n.material.map)n.material.map.anisotropy=4
  })
  return {obj,canvas,ctx,id}
 })
 let size=0
 function render(angle,still){
  const n=inspect>=0?(still?1100:530):still?(wheel?416:576):(wheel?212:312)
  if(n!==size){renderer.setSize(n,n,false);size=n}
  for(const {obj,canvas,ctx,id} of models){
   if(inspect>=0&&id!==inspect)continue
   obj.rotation.set(([.58,.33,.61,.12,.27,.12][id])+(inspect>=0?pitch:.09*Math.sin(angle)),(inspect>=0||!wheel?angle:angle-.93*Math.sin(angle))+[.4,-.54,.47,-.28,.33,.2][id],[-.54,.11,.08,.56,-.1,-.13][id],'ZXY')
   key.shadow.autoUpdate=still;key.shadow.needsUpdate=still;renderer.shadowMap.enabled=still
   scene.add(obj);renderer.render(scene,camera);scene.remove(obj)
   if(canvas.width!==n)canvas.width=canvas.height=n
   ctx.clearRect(0,0,n,n);ctx.drawImage(surface,0,0)
  }
 }
 render(inspect>=0?yaw:current,true)
 gpu=render
 hosts.forEach(host=>host.dispatchEvent(new Event('modelready')))
 if(wheel)wheel.closest("#objects").dispatchEvent(new Event("renderready"))
 surface.addEventListener('webglcontextlost',()=>{gpu=null;update()})
}
let requested=false;function beginStudio(){if(requested)return;requested=true;start().catch(e=>console.warn('3D fallback',e)).finally(()=>{
  document.querySelectorAll('.artifact,.cover .relic').forEach(host=>host.dispatchEvent(new Event('modelready')))
 })



}
if(wheel){
 const region=wheel.closest('#objects')
 region.addEventListener('pointerdown',beginStudio,{once:true})
 region.addEventListener('focusin',beginStudio,{once:true})
 const watch=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&scrollY>45){beginStudio();watch.disconnect()}},{threshold:[0,.15,.4]})
 watch.observe(wheel)
}else if(cover){cover.addEventListener('pointerdown',beginStudio,{once:true})}
})()