const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
if(q('#slides')){
 const hero=q('.hero'),first=hero.querySelector('img'),slides=JSON.parse(q('#slides').textContent)
 const frames=slides.map(([src,alt],i)=>{
  let img=i?new Image():first
  if(i){img.src=src;img.alt=alt;img.decoding='async';first.before(img)}
  img.classList.add('landscape')
  img.classList.toggle('showing',!i)
  return img
 })
 const bars=all('.landscape-bars i')
 let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,index=0,timer,visible=true
 function run(){
  clearTimeout(timer)


  hero.classList.toggle('still',reduced||!visible||document.hidden)
  if(reduced||!visible||document.hidden)return
  timer=setTimeout(()=>{
   const next=(index+1)%frames.length
   if(frames[next].naturalWidth){
    frames[index].classList.remove('showing');bars[index].classList.remove('lit')
    frames[next].classList.add('showing');bars[next].classList.add('lit')
    index=next
   }
   run()
  },7400)
 }

 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(hero)
 document.addEventListener('visibilitychange',run)
 run()
}
const modal=q('dialog');
if(modal){
 all('.album button').forEach(b=>b.onclick=()=>{const im=modal.querySelector('img');im.src=b.dataset.full;im.alt=b.querySelector('img').alt;modal.querySelector('p').textContent=im.alt;modal.showModal()});
 modal.querySelector('button').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()}
}
all('#poll button').forEach(b=>b.onclick=()=>{let card=b.closest('article'),note=card.querySelector('[aria-live]');card.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));note.textContent=b.dataset.note+' ';const a=document.createElement('a');a.textContent='Перейти →';a.href=b.dataset.link;note.append(a)});
const stages=all('#quiz article'),score=q('#score'),again=q('#again');
const game=q('#game');let points=0;
function show(n){
 stages.forEach((s,i)=>{s.hidden=i!==n;s.querySelector('[aria-live]').textContent='';s.querySelectorAll('button').forEach(x=>{x.disabled=false;x.classList.remove('bad')})});
 const done=n===stages.length;
 score.textContent=done?'Игра открыта! Баллы за первую попытку: '+points+' из '+n+'.':'Вопрос '+(n+1)+' из '+stages.length+'    ·    Баллы: '+points;
 again.hidden=!done;game.hidden=!done;
 if(done){location.hash='game';game.scrollIntoView({block:'start'})}
}
if(stages.length){
show(0);if(location.hash==='#game')location.replace('#quiz');
again.onclick=()=>{points=0;q('#resetShift').click();show(0);location.hash='quiz'};
all('#quiz article button').forEach(b=>b.onclick=()=>{
 const card=b.closest('article');
 if(b.dataset.ok==='1'){if(!card.querySelector('.bad'))points++;show(stages.indexOf(card)+1)}
 else{b.classList.add('bad');b.disabled=true;card.querySelector('[aria-live]').textContent='Подсказка: '+b.dataset.note}
})
}else if(game)game.hidden=false;