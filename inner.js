(()=>{
const section=document.querySelector('main > :is(.past,#path,#gallery,#event,#news,#visit,#quiz,.split.story)')
if(!section||document.querySelector('main>.hero'))return
const detail=section.matches('.story'),past=section.matches('.past')
const heading=section.querySelector('h1,h2')
const photo=detail?section.querySelector(':scope > img'):past?section.querySelector('.panorama img'):null
if(!heading)return
document.body.classList.add('inside')
const cover=document.createElement('div')
cover.className='cover'
const title=document.createElement('h1')
title.textContent=heading.textContent
const img=new Image()
img.alt=''
img.fetchPriority='high'
img.src=photo?.src||new URL('totma-'+({path:'p26_4',gallery:'p23_3',event:'p29_0',news:'53',visit:'p23_0',quiz:'43'}[section.id]||'p26_0')+'-1024x'+(section.id==='visit'?'576':'768')+'.jpg',document.currentScript.src)
cover.append(img,title)
section.before(cover)
heading.remove()
if(detail){
 if(photo){photo.style.display='none';section.prepend(photo)}
 const back=section.querySelector('div>a:first-child')
 if(back)cover.insertBefore(back,title)
}
if(past)section.querySelector('.panorama').remove()
if(section.id==='event')section.querySelector('small').textContent='Учебная программа. Даты вымышлены.'
section.querySelectorAll('.card h3,.album span').forEach(el=>el.textContent=el.textContent.replace(/\s*↗$/,''))
if(section.id==='path'||section.id==='event'){
 const object=document.createElement('div')
 object.className='relic'
 object.setAttribute('aria-hidden','true')
 cover.append(object)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const base=new URL('.',document.currentScript.src)
const key=past?'history':section.id
document.querySelector('.menuToggle')?.setAttribute('aria-label','Меню')
document.querySelector('header .brand')?.setAttribute('aria-label','Сользавод — главная')
img.classList.add('lit')
const sets={history:['p23_0','p26_4'],path:['43','53'],gallery:['p29_0','53'],event:['53','43'],news:['p26_4','p23_3'],visit:['53','p29_0'],quiz:['p26_4','53']}
function sizeTitle(){
 if(detail)return
 const short=matchMedia('(max-width:900px)').matches
 const width=cover.clientWidth*(cover.querySelector('.relic')&&!short?.585:.896)
 const meter=document.createElement('canvas').getContext('2d')
 meter.font='100px "Times New Roman"'
 const name=title.textContent.toUpperCase()
 const units=short&&name.length>12?name.split(' '):[name]
 const measured=Math.max(...units.map(t=>meter.measureText(t).width-5.5*t.length))
 const max=short?cover.clientWidth*.167:Math.min(cover.clientWidth*.148,cover.offsetHeight*.38)
 title.style.setProperty('--headline',Math.min(max,width*99/measured)+'px')
}
sizeTitle()
addEventListener('resize',sizeTitle)
if(sets[key]&&!detail&&!reduced.matches){
 const lines=document.createElement('div')
 lines.className='chapter-lines'
 lines.setAttribute('aria-hidden','true')
 lines.innerHTML='<i class="on"></i><i></i><i></i>'
 cover.append(lines)
 const frames=[img,...sets[key].map(code=>{
  const frame=new Image()
  frame.alt=''
  frame.decoding='async'
  frame.src=new URL('totma-'+code+'-1024x'+(code==='p23_0'?576:768)+'.jpg',base)
  title.before(frame)
  return frame
 })]
 let index=0,visible=false,timer
 function cycle(){
  clearTimeout(timer)
  if(document.hidden||!visible)return
  timer=setTimeout(()=>{
   const next=(index+1)%frames.length
   if(frames[next].naturalWidth){
    frames[index].classList.remove('lit')
    lines.children[index].classList.remove('on')
    frames[next].classList.add('lit')
    lines.children[next].classList.add('on')
    index=next
   }
   cycle()
  },7400)
 }

 new IntersectionObserver(([e])=>{visible=e.isIntersecting;cycle()}).observe(cover)
 document.addEventListener('visibilitychange',cycle)
}
if(reduced.matches)return
const fade=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(!e.isIntersecting)continue
  fade.unobserve(e.target)
  e.target.animate([{clipPath:'inset(0 0 98% 0)',transform:'scale(1.04)'},{clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],{duration:1100,easing:'cubic-bezier(.16,.72,.24,1)'})
 }
})
section.querySelectorAll('.chapter img,.album button img,.event img,.card img,.tm-yandex,.story blockquote').forEach(el=>fade.observe(el))
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target)
 target.animate([{opacity:0,translate:'0 36px'},{opacity:1,translate:'0 0'}],{duration:930,easing:'cubic-bezier(.18,.72,.24,1)',delay:target.matches('.card,.album button')?[...target.parentNode.children].indexOf(target)%3*85:0,fill:'backwards'})
}),{threshold:0})
section.querySelectorAll('.chapter,.card,.album button,.reserve-row,.tm-columns,article,blockquote').forEach(el=>observer.observe(el))
let frame
function move(){
 frame=0
 const y=Math.min(cover.offsetHeight,Math.max(0,-cover.getBoundingClientRect().top))
 for(const el of cover.querySelectorAll('img'))el.style.translate='0 '+y*.17+'px'
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(move)},{passive:true})
move()
})()