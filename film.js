(()=>{
const hero=document.querySelector('main>.hero')
if(!hero)return
const title=hero.querySelector('h1'),river=document.querySelector('#kovda'),root=document.querySelector('#objects')
function fit(){title.style.setProperty('--fit',hero.clientWidth*.9/title.offsetWidth)}
fit();addEventListener('resize',fit);document.fonts.ready.then(fit)
const menu=document.querySelector('.menuToggle')
menu?.setAttribute('aria-label','Меню')
hero.querySelector('p').textContent='Как из воды добывали соль? Пройдите по следам солеваров в Варницах под Тотьмой.'
root.querySelector('.words p').textContent='Выберите предмет и поверните его, чтобы рассмотреть детали.'
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
let raf=0
function scroll(){
 raf=0
 const box=river.getBoundingClientRect()
 const dy=Math.max(-1,Math.min(1,(innerHeight/2-box.top-box.height/2)/innerHeight))
 river.style.setProperty('--river',dy*box.height*.068+'px')
}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(scroll)},{passive:true})
scroll()
let prev=-1
new MutationObserver(()=>{
 const chosen=root.querySelector('.chosen')
 const now=root.classList.contains('open')?Number(chosen?.dataset.index):-1
 if(now===prev)return
 const dir=(now-prev+6)%6===5?-1:1
 const el=root.querySelector('.inspect3d canvas')
 if(now>0&&el){
  const first=prev===-1
  el.getAnimations().forEach(a=>a.cancel())
  el.animate([{opacity:0,translate:first?'0 12%':'0 '+dir*65+'%',scale:first?.6:.9},{opacity:1,translate:'0 0',scale:1}],{duration:720,easing:'cubic-bezier(.18,.73,.19,1)'})
 }
 prev=now
}).observe(root,{subtree:true,attributes:true,attributeFilter:['class']})
})()
