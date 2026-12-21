(()=>{
if(!document.body.classList.contains('inside'))return
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],base=new URL('.',document.currentScript.src),nav=all('header #primary a')
const text=(s,t)=>{const e=$(s);if(e)e.textContent=t}
const box=(tag,cl,html)=>{let e=document.createElement(tag);e.className=cl;e.innerHTML=html;return e}
const pic=i=>base+'museum-'+i+'.jpg'
const main=$('main'),note=$('.fieldnote'),head=$('main .cover h1')
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function intro(id,title,ital,copy){
 const lead=$(id+' .northLead')
 if(!lead)return
 const wrap=box('div','chapterIntro','<h2>'+title+' <em>'+ital+'</em></h2><p>'+copy+'</p>')
 lead.replaceWith(wrap)
 return wrap
}
function filters(el,items,labels,groups){
 const bar=box('div','chooseShelf','')
 bar.setAttribute('role','group');bar.setAttribute('aria-label','Выбор темы')
 labels.forEach((name,i)=>{
 const b=box('button','',name);b.type='button';b.setAttribute('aria-pressed',String(i===0))
 b.onclick=()=>{
 for(const t of bar.children)t.setAttribute('aria-pressed',String(t===b))
 let visible=0
 items.forEach((item,k)=>{
 const show=!i||groups[k]===i
 item.hidden=!show;item.classList.toggle('firstPrint',show&&!visible)
 if(show){visible++;if(motion)item.animate([{opacity:.12,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,delay:35*visible,fill:'backwards'})}
 })
 }
 bar.append(b)
 })
 el.after(bar)
}
if($('.past')){
 const old=$('#timeline .folio')
 if(old){const panel=box('div','archiveLeaf',old.innerHTML);old.replaceWith(panel)}
 text('#about p','Если идти вдоль Ковды и смотреть только на крыши, можно пропустить самую старую часть промысла. У кромки воды видны срезы полых стволов. По этим трубам из глубины поднимали рассол.')
 text('#about p+p','К концу XIX века промысел угас. Спустя много лет музейщики соединили пять найденных труб одной тропой. Так стало видно, как далеко друг от друга располагались скважины.')
 $('#about div>em')?.remove()
 text('#rings p','В один год дерево прибавляет в толщине больше, в другой меньше. Получается узор из широких и узких колец. Исследователи нашли такой же узор у деревьев с известными датами и определили год рубки. Выберите находку и узнайте, где она сохранилась.')
 const timeline=$('#timeline')
 timeline.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(motion)timeline.querySelector('article:not([hidden])')?.animate([{opacity:0},{opacity:1}],{duration:650})}))
 if(note)note.remove()
}
if($('#path')){
 intro('#path','От воды','до кристалла','За одну смену вода трижды меняет роль. Сначала она выносит соль из глубины, у печи уходит с паром, а в амбаре от неё приходится беречь готовый запас.')
 all('#path .card').forEach((a,i)=>{
 const img=a.querySelector('img'),h=a.querySelector('h3')
 if(!img||!h)return
 const copy=box('div','wayCopy','<span>'+['У колодца','У огня','Под крышей'][i]+'</span>')
 copy.append(h)
 copy.append(box('p','',[
 'По виду ведро рассола мало отличается от ведра речной воды. Почему же ради него приходилось бурить скважину?',
 'Войдите под крышу варницы. Прямо над огнём стоит огромный железный противень. Как его форма помогает солевару?',
 'На лопатке уже лежат кристаллы. Проследите путь последней капли рассола и узнайте, зачем рядом с варницей поставили амбар.'
 ][i]))
 a.replaceChildren(img,copy)
 })
}
if($('#gallery')){
 const start=intro('#gallery','В объективе','Варницы','Понаблюдайте за руками солевара, загляните в раскоп и сравните летний берег с зимним. Откройте снимок, чтобы рассмотреть его поближе.')
 const photos=all('#gallery .album button')
 const desc=['На берегу собираются участники конкурса солеваров.','Между деревянными постройками тянется дощатый настил.','Над краем колодца показалось ведро. На секунду весь вес рассола приходится на руки.','Из-за пара едва виден противоположный край чрена.','Присмотритесь к краю лопатки. Так выглядит соль сразу после варки.','Сверху хорошо видно, как один ряд брёвен ложится на другой.','В сумерках огни подчёркивают очертания крыш.','Исследователи фиксируют положение находок на местности.','На макете удобнее всего проследить путь от воды до амбара.','Под снегом особенно ясно видна линия настила.','Этот образец привезли из Соль-Илецка. Рассмотрите плоские грани кристалла.','Вечерний свет делает пар над чреном особенно заметным.']
 photos.forEach((b,i)=>{
 b.addEventListener('click',()=>queueMicrotask(()=>{
 const p=$('#gallery dialog p');if(p&&desc[i])p.textContent=b.querySelector('span').textContent+'. '+desc[i]
 }))
 })
 filters(start,photos,['Все снимки','Ремесло','Место','Исследования'],[1,2,1,1,1,2,2,3,3,2,3,1])
}
if($('#event')){
 const start=intro('#event','Как провести','день','Пройдите по настилам вдоль Ковды, вырастите кристалл или поработайте с картой. Выберите, что вам ближе, и откройте программу встречи.')
 const rows=all('#event .reserve-row')
 filters(start,rows,['Все встречи','Прогулки','Мастерские','Показ и игра'],rows.map(r=>{const f=r.querySelector('.format')?.textContent||'';return /рогулка|олевая/.test(f)?1:/мастерская/i.test(f)?2:3}))
}
if($('#news')){
 intro('#news','Вещи','с историей','У кромки воды осталась труба. В музейной витрине лежат зубчатый венец и стеклянный прибор. Что связывает эти три находки?')
 all('#news .card').forEach((a,i)=>{
 const h=a.querySelector('h3'),im=a.querySelector('img')
 if(!h||!im)return
 const wrap=box('div','storyPreview','<span>'+['На берегу','Из коллекции','Опыт с рассолом'][i]+'</span>')
 const p=box('p','','')
 while(h.nextSibling)p.append(h.nextSibling)
 wrap.append(h,p);a.replaceChildren(im,wrap)
 })
}
if($('#visit')){
 const start=intro('#visit','Дорога','к варницам','Музей «Соль Тотемская» находится в деревне Варницы, на улице Кокаревский Сад, 1Б. Перед поездкой уточните в музее время посещения.')
 const map=$('#tm-map')
 const aside=box('div','travelRow','<a href="tel:+78173922337">+7 (81739) 2-23-37</a>')
 if(map){map.textContent='Маршрут в Яндекс Картах';aside.append(map)}
 if($('#booking'))aside.append(box('a','walkLink','Записаться на прогулку')),aside.lastChild.href='#booking'
 start.after(aside)
 text('.tm-map-caption','Для загрузки Яндекс Карт нужен интернет.')
 text('#visit .tm-columns>div:first-child>p','С чего начать прогулку? У воды найдите край деревянной трубы. Потом пройдите к колодцу и представьте, сколько раз нужно поднять ведро, чтобы наполнить чрен.')
 if($('#booking'))text('#booking h2','Прогулка по Варницам')
}
if($('#quiz')){
 intro('#quiz','Ваша','смена','Сначала разберитесь, как устроена варница. Затем попробуйте сами поднять рассол, удержать жар и перенести соль в амбар.')
 text('#quiz>p','За ответ с первой попытки вы получаете балл. Если ошиблись, прочтите подсказку и попробуйте ещё раз. После последнего вопроса откроется игра.')
 const score=$('#score'),qs=all('#quiz article')
 const meter=box('div','quizMeter',qs.map(()=>'<i></i>').join(''))
 meter.setAttribute('aria-hidden','true');score.after(meter)
 function progress(){const n=qs.findIndex(x=>!x.hidden);[...meter.children].forEach((e,i)=>e.classList.toggle('filled',n<0||i<=n))}
 new MutationObserver(progress).observe($('#quiz'),{subtree:true,attributes:true,attributeFilter:['hidden']});progress()
}
const detail=$('.split.story')
if(detail){
 const h=head.textContent.trim(),program=detail.querySelector('.program'),stop=detail.querySelector('.stopTitle')
 const related=program?['Подготовиться к поездке','Где встречаемся','Проверьте дорогу до Варниц и сохраните адрес музея перед выходом.',6,7]:stop?['Заглянуть в коллекцию','Инструменты солевара','Поверните предметы и найдите тот, без которого эта часть работы остановилась бы.',0,30]:['Ко всем историям','Ещё из дневника','Соберите историю промысла по следам у воды и вещам из музейной коллекции.',5,13]
 const rail=box('section','afterStory','<img loading="lazy" src="'+pic(related[4])+'" alt=""><div><h2>'+related[1]+'</h2><p>'+related[2]+'</p><a href="'+nav[related[3]].href+(stop?'#objects':'')+'">'+related[0]+'</a></div>')
 detail.after(rail)
 if(!program&&!stop){
 const im=detail.querySelector(':scope>img')
 const labels=['Верхний срез рассольной трубы','Зубчатый венец бура с завода Кокорева','Ареометр с завода Кокорева']
 const i=/Зубья/.test(h)?1:/Сколько/.test(h)?2:0
 const f=box('figure','objectPlate','<img src="'+pic([3,21,22][i])+'" alt=""><figcaption>'+labels[i]+' · Тотемское музейное объединение</figcaption>')
 detail.prepend(f);detail.classList.add('readingRoom')
 }
}
if(motion){
const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){io.unobserve(target);target.animate([{opacity:.15,translate:'0 25px'},{opacity:1,translate:'0 0'}],{duration:850,easing:'cubic-bezier(.15,.7,.25,1)'})}}))
all('.chapterIntro,.archiveLeaf,.afterStory,.objectPlate').forEach(x=>io.observe(x))
}
})()
