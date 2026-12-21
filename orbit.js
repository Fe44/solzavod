(()=>{
const root=document.querySelector('#objects');if(!root)return
const wheel=root.querySelector('.wheel'),items=[...wheel.querySelectorAll('.relic')],card=root.querySelector('.story'),words=root.querySelector('.words'),pivot=wheel.querySelector('.pivot'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let spin=!reduce.matches,open=false,angle=0,active=0,drag=null,visible=false,then=0,ignore=0,raf=0
function place(){
 items.forEach((b,i)=>{let a=angle+i*Math.PI/3
 b.style.setProperty('--x',Math.sin(a)*130+'%');b.style.setProperty('--y',-Math.cos(a)*130+'%')
 b.style.setProperty('--lean',0+'deg')})
 let focus=(6-Math.round(angle/(Math.PI/3))%6)%6
 if(active!==focus||!pivot.dataset.ready){active=focus;pivot.dataset.ready='1';pivot.querySelector('strong').textContent=items[active].dataset.name;pivot.querySelector('small').textContent='0'+(active+1)+' / 06'}
}
function loop(time){
 raf=0;if(!visible||open||!spin||document.hidden)return
 if(!drag){angle+=Math.min(50,time-then)*.000156;place()}
 then=time;raf=requestAnimationFrame(loop)
}
function run(){if(!raf)raf=requestAnimationFrame(loop)}
new IntersectionObserver(es=>{visible=es[0].isIntersecting;run()}).observe(root)
document.addEventListener('visibilitychange',run)




function show(i){
 if(open&&!reduce.matches)card.querySelector('[aria-live]').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
 active=(i+6)%6;let b=items[active]
 items.forEach(el=>el.classList.toggle('chosen',el===b))
 card.querySelector('small').textContent='0'+(active+1)+'  /  06'
 card.querySelector('h3').textContent=b.dataset.name;card.querySelector('p').textContent=b.dataset.copy
 open=true;root.classList.add('open');wheel.inert=words.inert=true;card.inert=false
 if(!card.contains(document.activeElement))card.querySelector('.return').focus({preventScroll:true})
 if(root.getBoundingClientRect().top<-60||root.getBoundingClientRect().bottom>innerHeight+85)root.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'})
}
function close(){
 if(!open)return
 open=false;angle=-active*Math.PI/3;place();root.classList.remove('open')
 wheel.inert=words.inert=false;card.inert=true;items[active].focus({preventScroll:true});run()
}
const dismiss=card.querySelector('.return')
dismiss.onclick=close
dismiss.addEventListener('pointerup',e=>{
 if(e.pointerType==='touch'&&document.elementFromPoint(e.clientX,e.clientY)?.closest('.return')===dismiss){ignore=performance.now()+400;close()}
})
function step(d){if(open)show(active+d);else{angle=(Math.round(angle/(Math.PI/3))-d)*Math.PI/3;place()}}
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step))
items.forEach((b,i)=>b.onclick=()=>{if(performance.now()>ignore)show(i)})
pivot.onclick=()=>{if(performance.now()>ignore)show(active)}
root.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}
wheel.onpointerdown=e=>{if(e.button!==0||open)return;drag={x:e.clientX,angle,id:e.pointerId}}
wheel.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x
 if(Math.abs(dx)>6||drag.moved){root.classList.add("dragging");drag.moved=true;wheel.setPointerCapture(e.pointerId);angle=drag.angle+dx/wheel.clientWidth*5;place();ignore=performance.now()+350}}
function end(){root.classList.remove("dragging");if(drag?.moved){step(0);ignore=performance.now()+350}drag=null}
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)
place();run()
if(!reduce.matches){
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(38px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,easing:'cubic-bezier(.16,.78,.26,1)'})}}),{threshold:.08})
 document.querySelectorAll('.coverstory,.journalhead,.triptych,.bill,.feature,.visitpost,#finds,#objects .words').forEach(el=>io.observe(el))
}
})()
