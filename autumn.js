(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],base=new URL('.',document.currentScript.src),pic=n=>base+'museum-'+n+'.jpg'
const j=$('.journal'),f=$('#finds')
if(!j||!f)return
const book='<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',fire='<path d="M9 21C0 16 10 11 8 7l4 4q3-4 1-9c12 13 5 18 2 19q2-4-2-7-1 4-4 7Z"/>'
for(const [sel,d] of [['#kovda .sidepaper a',book],['.journal .feature a',fire]]){
const a=$(sel);if(a){a.classList.add('engrave');a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round">'+d+'</svg>')}}
const archiveLink=f.querySelector('article a').href
const photos=all('#finds figure img')
const places=[
 ['У самой воды','Из Ковды выступает деревянное кольцо. Это верхний край «Курортной» трубы, по которой поднимали рассол.'],
 ['Под землёй','Посмотрите на человека рядом с трубой в раскопе. Представьте, какой толщины был ствол, прежде чем из него вынули сердцевину.'],
 ['В музейном дворе','В Тотемском краеведческом музее трубу подвесили целиком. Вместо кольца у воды здесь можно увидеть весь полый ствол.']
]
f.className='riverFinds'
f.innerHTML='<div class="bankTitle"><h2>Что осталось<br>от <em>варниц</em></h2><p>Три деревянные трубы для подъёма рассола сохранились в Варницах и Тотьме. По годичным кольцам исследователи узнали, когда срубили каждое дерево.</p></div><div class="banks">'+places.map(([title,copy],i)=>'<article><div class="bankView"><img loading="lazy" src="'+photos[i].src+'" alt="'+photos[i].alt+'"></div><span>'+[1527,1538,1541][i]+' год</span><h3>'+title+'</h3><p>'+copy+'</p></article>').join('')+'</div><a class="bankRead" href="'+archiveLink+'">Как узнали возраст труб?</a>'

const trip=$('.journal .triptych'),cards=[...trip.querySelectorAll('a')],day=document.createElement('section')
day.className='craftDay'
day.innerHTML='<div class="hours">'+['Утро','Полдень','Вечер'].map(x=>'<button type="button">'+x+'</button>').join('')+'</div><div class="moment" aria-live="polite"></div>'
const qa=[["Зачем у колодца длинная жердь?", "Попробуйте мысленно поднять полное ведро с глубины, а потом повторить это ещё девятнадцать раз. Столько десятилитровых вёдер нужно, чтобы набрать 200 литров рассола для одной показательной варки в Варницах.", "Часть работы берёт на себя колодец-журавль. Пока солевар опускает пустое ведро, на другом конце жерди поднимается тяжёлый груз. Когда ведро наполняется, груз идёт вниз и помогает вытянуть рассол."], ["Почему чрен такой широкий?", "Представьте, что вы разлили горячий чай из чашки в блюдце. Над широким блюдцем пар поднимается сразу со всей поверхности. По тому же принципу работал чрен — огромный железный противень над печью.", "При одинаковой температуре с широкой поверхности за то же время испаряется больше воды. Солевар поддерживал ровный жар и следил за дном. Когда рассол становился насыщенным, в прозрачной жидкости появлялись первые белые крупинки. Их уже можно было собирать, хотя в чрене ещё плескался рассол."], ["Сразу ли соль уносили в амбар?", "Зачерпните ложкой мокрый сахар со дна чашки. Между крупинками останется жидкость. Так и у соли из чрена между кристаллами прятался крепкий рассол.", "Солевар подхватывал соль лопатой с отверстиями. Рассол стекал обратно в чрен, и из него можно было получить ещё немного соли. Кристаллы раскладывали на деревянном настиле в тепле варницы. Только после просушки соль ссыпали в мешки и несли в амбар."]]
const views=[['totma-p23_8-1024x768.jpg','Мужчина с ведром у колодца'],['totma-p-1_1-1024x682.jpg','Участники варки соли у чрена с горячим рассолом'],['totma-p29_0-1024x768.jpg','Люди у варницы в вечернем свете']]
const tabs=[...day.querySelectorAll('button')],stage=day.lastElementChild
stage.removeAttribute('aria-live')
stage.className='dayStage'
day.id='salt-day'
const scenes=cards.map((a,i)=>{
 const m=document.createElement('div')
 m.className='moment'
 m.innerHTML='<div class="dayPic"><img src="'+base+views[i][0]+'" alt="'+views[i][1]+'"></div><article><h3>'+a.querySelector('h3').textContent+'</h3><details><summary>'+qa[i][0]+'</summary><p>'+qa[i].slice(1).join('</p><p>')+'</p></details><a href="'+a.href+'">Об этом этапе</a></article>'
 stage.append(m)
 return m
})
let current=0,visible=false,timer,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function schedule(){
 clearTimeout(timer)
 if(visible&&!reduced&&!document.hidden&&!scenes[current].querySelector('details').open)timer=setTimeout(()=>show((current+1)%3),7500)
}
function show(i){
 current=i
 scenes.forEach((m,k)=>{
 m.inert=k!==i
 m.classList.toggle('now',k===i)
 if(k!==i)m.querySelector('details').open=false
 tabs[k].setAttribute('aria-pressed',k===i)
 })
 schedule()
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
scenes.forEach(m=>m.querySelector('details').addEventListener('toggle',schedule))
trip.replaceWith(day);show(0)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(day)
document.addEventListener('visibilitychange',schedule)



const names=all('#objects .relic').map(b=>b.dataset.name)
all('#objects .story [data-step]').forEach(btn=>{
 const refresh=()=>{
 const i=names.indexOf(btn.textContent.trim())
 if(i>=0)btn.style.setProperty('--mini','url("'+base+'front'+i+'.webp")')
 }
 new MutationObserver(refresh).observe(btn,{childList:true,subtree:true,characterData:true})
 refresh()
})

const grid=$('.journal .grid'),visit=$('.visitpost'),url=visit.href,news=grid.previousElementSibling.querySelector('a').href
const stories=[...grid.querySelectorAll('a')].map(a=>a.href)
const notes=[[3,'Что искать у самой воды','Как отличить старую трубу от обычного пня у берега Ковды.',stories[0]||news],[21,'Зубья, которые врезались в землю','С чего начиналась работа над скважиной.',stories[1]||news],[22,'Сколько соли в прозрачной воде?','Что измеряли на заводе Кокорева и зачем.',stories[2]||news]]
grid.className='fieldNotes'
grid.innerHTML=notes.map(([n,h,p,l])=>'<a href="'+l+'"><div><img loading="lazy" src="'+pic(n)+'" alt=""></div><article><h3>'+h+'</h3><p>'+p+'</p></article></a>').join('')
visit.outerHTML='<section class="weekend"><img loading="lazy" src="'+pic(6)+'" alt="Вечер в Варницах"><article><h2>В гости<br>в <em>Варницы</em></h2><p>Деревня Варницы<br>ул. Кокаревский Сад, 1Б</p><a href="tel:+78173922337">+7 (81739) 2-23-37</a><div><a class="engrave" href="'+url+'#visit">На карте</a><a class="engrave" href="'+url+(url.includes('.html')?'#contact">Контакты музея':'#booking">Запись на прогулку')+'</a></div></article></section>'
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.animate([{opacity:.15,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:900,easing:'cubic-bezier(.2,.7,.25,1)'})}}))
all('.banks article,.craftDay,.fieldNotes>a,.weekend').forEach(x=>io.observe(x))}
})()
