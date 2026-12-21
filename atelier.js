(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const hero=$('main>.hero'),cover=$('main>.cover'),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const split=(el,n=1)=>{
  if(!el||el.querySelector('a,button,em'))return
  const words=el.textContent.trim().split(/\s+/)
  if(words.length<=n)return
  const accent=document.createElement('em')
  accent.textContent=words.splice(-n).join(' ')
  el.replaceChildren(words.join(' ')+' ',accent)
 }
 if(hero){
  const first=hero.querySelector('div'),h=hero.querySelector('h1'),frames=all('.hero img.landscape')
  const masks={
   p29_0:'17.5% 34.6%,21.6% 32.7%,21.6% 29%,22% 29%,22.1% 25%,22.8% 24.7%,23% 22%,23.6% 24.6%,24.4% 24.2%,24.8% 21%,25.3% 24.5%,26% 24.9%,26.7% 22%,27.2% 25.4%,27.4% 29%,28.5% 30%,28% 35%,32.7% 35%,33% 28.5%,34.8% 27.8%,37% 28.4%,37% 35%,41% 37%,41% 48%,17.5% 48%',
   '53':'8% 45%,30.2% 26.9%,46.8% 46%,46% 65%,8% 65%,8% 45%,52% 46%,60% 41%,64% 38%,71.6% 31.7%,76% 34.7%,81% 38%,88% 40%,92% 43%,100% 45%,100% 60%,52% 60%,52% 46%',
   p23_3:'10% 52%,21% 40%,34.3% 36.5%,44% 50%,43% 64%,10% 64%'
  }
  frames.forEach(frame=>{
   const name=Object.keys(masks).find(key=>frame.src.includes('totma-'+key+'.'))
   if(!name)return
   const skin=document.createElement('div')
   skin.className='skyline'
   skin.style.clipPath='polygon('+masks[name]+')'
   skin.style.backgroundImage='url("'+frame.src+'")'
   hero.append(skin)
   const sync=()=>skin.classList.toggle('visible',frame.classList.contains('showing'))
   sync();new MutationObserver(sync).observe(frame,{attributes:true,attributeFilter:['class']})
  })
  const info=hero.querySelector('p')
  info.textContent='Как из воды добывали соль? Пройдите по следам солеваров в Варницах под Тотьмой.'
  const adjust=()=>{
   const height=hero.clientHeight,w=hero.clientWidth
   const iw=Math.max(w,height*4/3)
   const y=Math.max(0,iw*.75-height)
   hero.style.setProperty('--image-width',iw+'px')
   hero.style.setProperty('--image-shift',(-y*.16)+'px')
   const font=Math.min(w*.16,height*.235)
   h.style.fontSize=font+'px'
   h.style.setProperty('--width-fit',w*.925/h.offsetWidth)
   h.style.top=Math.max(96,height*.32-font*.78)+'px'
  }
  adjust();new ResizeObserver(adjust).observe(hero);document.fonts.ready.then(adjust)
  split($('#kovda h2'));all('.journalhead h2,.feature h2').forEach(el=>split(el))
 }
 if(cover){
  const title=cover.querySelector('h1'),section=cover.nextElementSibling
  const detail=section.classList.contains('story')
  if(!detail)split(title)
  const adjust=()=>{
   const max=cover.clientWidth
   if(detail)return
   let size=Math.min(max*(max<801?.15:.122),cover.clientHeight*.3)
   const space=cover.querySelector('.relic')&&max>900?max*.62:max*.89
   title.style.maxWidth=space+'px'
   title.style.fontSize=size+'px'
   for(let i=0;i<12&&title.scrollWidth>space+3;i++)title.style.fontSize=(size*=.93)+'px'
  }
  adjust();document.fonts.ready.then(adjust);addEventListener('resize',adjust)
  all('.chapter h2,.past .tm h2,#visit h2').forEach(el=>split(el))
 }
 if(motion){
  const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return
   reveal.unobserve(target)
   target.animate([{opacity:0,translate:'0 24px',clipPath:'inset(0 0 95% 0)'},{opacity:1,translate:'0 0',clipPath:'inset(-20% -10%)'}],{duration:1100,easing:'cubic-bezier(.17,.8,.24,1)'})
  }),{threshold:.08})
  all('.journalhead h2,.sidepaper h2,.feature h2,.chapter h2,.signature,.destination,.tm-columns,.tm-plan,.album button span').forEach(el=>reveal.observe(el))
 }
})()

;const museumSources={"2": "https://totmamuz.ru/wp-content/uploads/2021/11/\u0421\u0442\u0430\u0440\u043e\u0435-\u0423\u0441\u043e\u043b\u044c\u0435-\u043f\u043e\u0441\u043b\u0435-2.jpg", "3": "https://totmamuz.ru/wp-content/uploads/2021/10/\u0420\u0430\u0441\u0441\u043e\u043b\u044c\u043d\u044b\u0439-\u043a\u043e\u043b\u043e\u0434\u0435\u0446.jpg", "5": "https://totmamuz.ru/wp-content/uploads/2020/11/\u041c\u0430\u0440\u0438\u044f-\u0412\u043e\u0440\u043e\u0436\u0435\u0439\u043a\u0438\u043d\u0430-\u043d\u0430-\u0442\u043e\u0442\u0435\u043c\u0441\u043a\u043e\u043c-\u0423\u0441\u043e\u043b\u044c\u0435.jpg", "6": "https://totmamuz.ru/wp-content/uploads/2020/08/varnicy-zima.jpg", "7": "https://totmamuz.ru/wp-content/uploads/2020/08/sumorinski.jpg", "13": "https://totmamuz.ru/wp-content/uploads/2020/06/IMG-9414ab205428db21929e811ee008f12d-V.jpg", "14": "https://totmamuz.ru/wp-content/uploads/2020/06/ezuOmZFpFxw.jpg", "15": "https://totmamuz.ru/wp-content/uploads/2018/01/10956..jpg", "17": "https://totmamuz.ru/wp-content/uploads/2026/07/\u0421\u043e\u043b\u0435\u0432\u0430\u0440-\u041d\u0430\u0442\u0430\u043b\u044c\u044f-\u0418\u0433\u043d\u0430\u0442\u044c\u0435\u0432\u0441\u043a\u0430\u044f.jpg", "18": "https://totmamuz.ru/wp-content/uploads/2021/05/\u0421\u043e\u043b\u0435\u0432\u0430\u0440\u044b-1.jpg", "30": "https://totmamuz.ru/wp-content/uploads/2017/11/Zal-solevareniya.jpg", "31": "https://totmamuz.ru/wp-content/uploads/2021/03/\u041d\u0430-\u0441\u043e\u043b\u044f\u043d\u043e\u043c-\u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0435-\u0432-\u0434\u0435\u0440\u0435\u0432\u043d\u0435-\u0412\u0430\u0440\u043d\u0438\u0446\u044b.jpg", "33": "https://totmamuz.ru/wp-content/uploads/2020/08/posad.jpg"};
;(()=>{
const base=new URL('.',document.currentScript.src),$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const photos={2:'Старое Усолье с высоты',3:'Рассольный колодец',5:'Полевые работы на Тотемском Усолье',6:'Усолье зимой. Фото А. Нестеренко',7:'Панорама Старого Усолья',13:'Макет Усолья',14:'Берега реки в Варницах',15:'Кристалл соли из Соль-Илецка. ТМО НВ-10956',17:'Солевар за работой',18:'Пар над чреном вечером',30:'Зал солеварения',31:'Зимняя прогулка по Варницам',33:'Варницы с высоты'}
const src=id=>new URL('museum-'+id+'.jpg',base).href
function setPhoto(img,id){
 if(!img||!id)return
 img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=src(id);img.alt=photos[id]
}
const programmes=[
 ['Как растёт кристалл',15,'Мастерская','45 минут','Рассмотрите грани каменной соли под лупой и заложите опыт, за которым сможете наблюдать дома.',[
 'Сравним крупный кристалл с щепоткой мелкой соли. Найдём плоские грани и рассмотрим углы под лупой.',
 'Приготовим соляной раствор и подвесим в нём нить. Отметим на банке начальный уровень воды.',
 'Зарисуем первый образец. Дома в течение недели будем отмечать, как меняется уровень воды и где появляются кристаллы.'],'С собой — небольшая прозрачная банка с крышкой. На фотографии — образец из Соль-Илецка, коллекция Тотемского музейного объединения.'],
 ['По настилам Варниц',14,'Прогулка','60 минут','От берега Ковды до амбара пройдём путь одной капли рассола. На каждой остановке найдём подсказку в самом пейзаже.',[
 'Начнём у воды. С настила поищем потемневшие кольца дерева и сравним их с фотографией старого колодца.',
 'У колодца-журавля разберёмся, зачем на другом конце рычага нужен противовес.',
 'Дойдём до варницы и амбара. На схеме отметим, где рассол превращался в соль, а где её оставляли сушиться.'],'Встречаемся у входа в комплекс. Выберите удобную обувь для прогулки по настилам.'],
 ['Разговор у чрена',17,'Показ ремесла','50 минут','Почему солевар следил за паром и что искал на краю чрена? Наблюдаем за вываркой и знакомимся с инструментами мастера.',[
 'Рассмотрим на макете, как устроена варница. Найдём печь и широкий железный противень — чрен.',
 'Понаблюдаем за поверхностью рассола. Обсудим, куда уходит вода и почему на стенках остаётся белый ободок.',
 'Сравним влажную и просушенную соль. Разберёмся, зачем кристаллам давали стечь перед отправкой в амбар.'],'Показ ведёт мастер. Зрители наблюдают за горячим чреном с отведённого места.']
]
const page=$('main>.cover')?.nextElementSibling
programmes.push(...[["Следы под ногами", 5, "Полевая лаборатория", "70 минут", "Примерим роль исследователей. Найдём следы соляных скважин и составим паспорт одной находки.", ["На берегу сравним старую фотографию колодца с тем, что видно сегодня.", "Выберем одну трубу и зарисуем её с настила. Отметим на рисунке трещины и сохранившиеся края древесины.", "Составим карточку находки и обменяемся ею с другой командой. Проверим, можно ли по описанию найти то же место."], "Захватите карандаш и блокнот. Осматриваем находки с настила, не касаясь древесины.", "28 июля, 12:00", "У берега Ковды"], ["Вещи с секретом", 30, "Музейная игра", "40 минут", "Сможете узнать инструмент по одной детали? Разгадаем назначение предметов и соберём рабочее место солевара.", ["Вытянем карточку с крупным планом предмета. По форме и следам износа предположим, как им пользовались.", "Найдём предмет на фотографии экспозиции. Сравним свою версию с музейной подписью.", "Разложим карточки в порядке работы мастера — от подъёма рассола до просушки кристаллов."], "Играем парами или небольшими командами. Карточки выдадим на месте.", "1 августа, 15:00", "Мастерская"], ["Варницы с высоты", 2, "Картографическая мастерская", "55 минут", "Превратим снимок с высоты в собственную карту прогулки. У каждого получится открытка с маршрутом по Усолью.", ["Найдём на панораме русло реки, крыши построек и линии дорог. Выберем три ориентира для прогулки.", "Перенесём их на плотную бумагу. Придумаем условные знаки для скважины, варницы и амбара.", "Поменяемся картами и попробуем прочитать чужой маршрут. Подпишем открытку и заберём её с собой."], "Бумага, карандаши и распечатки панорамы входят в занятие. Навыки рисования не нужны.", "8 августа, 11:30", "Мастерская"]])
function program(title){return programmes.find(p=>p[0]===title?.trim())}
all('#event .reserve-row').forEach(row=>{
 const el=row.querySelector('a.event'),p=program(el?.querySelector('h3')?.textContent)
 if(!p)return
 const strong=el.querySelector('strong'),when=strong.firstChild.textContent.split(',')
 strong.textContent=when[0]
 const time=document.createElement('i');time.textContent=when.slice(1).join(',').trim()+'  ·  '+p[3];strong.append(time)
 el.querySelector('p').textContent=p[4]
 el.querySelector('h3').insertAdjacentHTML('beforebegin','<span class="format">'+p[2]+'</span>')
 el.querySelector('div').insertAdjacentHTML('beforeend','<span class="read-more">Программа встречи ↗</span>')
 setPhoto(el.querySelector('img'),p[1])
})
if($('#event>small'))$('#event>small').textContent='Учебная афиша. Даты и программа встреч вымышлены.'
const detail=$('.cover:has(a) h1')
if(detail){
 const p=program(detail.textContent)
 if(p){
  setPhoto($('.cover img'),p[1]);setPhoto($('.split.story > img'),p[1])
  const text=$('.split.story>div>p')
  if(text){
   text.textContent=p[4]
   text.insertAdjacentHTML('afterend','<div class="program"><h2>Что будем делать</h2><ol>'+p[5].map((s,i)=>'<li><i>0'+(i+1)+'</i><span>'+s+'</span></li>').join('')+'</ol><p>'+p[6]+'</p></div>')
  }
 }
}
const sets={history:[6,5],path:[3,18],news:[2,13],gallery:[7,32],visit:[7,14],event:[18,31],quiz:[30,3]}
const key=page?.classList.contains('past')?'history':page?.id
const heroPics={event:13,visit:33,news:5,gallery:6,path:7,quiz:18}
if(sets[key])all('.cover>img').forEach((el,i)=>setPhoto(el,i?sets[key][i-1]:heroPics[key]))
const nav=[...document.querySelectorAll('header #primary a')]
const notes={
 history:[5,'Как читают следы на берегу','Сначала посмотрите на местность глазами исследователя. Где проходит вода? Какие деревянные детали видны над землёй? Затем сравните свои наблюдения с фотографиями раскопок.','Рассмотреть фотографии',3],
 path:[13,'От скважины до амбара','На макете легче увидеть, зачем постройки стояли рядом. Рассол поднимали из скважины, доставляли в варницу и нагревали. Уже готовую соль уносили под крышу, подальше от сырости.','Изучить историю',1],
 gallery:[30,'Что осталось за кадром','Узкая деревянная труба, длинный рычаг и широкий железный чрен выполняли совершенно разную работу. Откройте коллекцию, чтобы рассмотреть каждый предмет со всех сторон.','К коллекции',0],
 event:[6,'Варницы в другое время года','Зимой на снегу особенно хорошо видны силуэты построек. Сравните этот снимок с летней панорамой. Какие ориентиры вы узнаете в любое время года?','Посмотреть фотографии',3],
 visit:[2,'Сначала — к воде','Оставьте время на короткую остановку у Ковды. Взгляните на берег с настила, затем пройдите к варнице. Перед поездкой уточните часы работы в музее.','Выбрать прогулку',4],
 news:[6,'За кадром проекта','Летом деревянные срубы теряются среди зелени. Зимой хорошо видны линии крыш и тропа у реки. Сравните виды Варниц в разное время года в фотоальбоме.','Открыть альбом',3],
 quiz:[13,'Подсказка к испытанию','Вспомните три действия солевара. Сначала он поднимал рассол, затем выпаривал воду и только потом убирал соль на хранение. Где на макете вы бы разместили каждую из этих работ?','Повторить маршрут',2]
}
if(notes[key]&&nav.length>=8){
 const [id,title,copy,link,index]=notes[key],note=document.createElement('section')
 note.className='fieldnote'
 
 note.innerHTML='<img loading="lazy" alt=""><div><h2>'+title+'</h2><p>'+copy+'</p><a>'+link+' →</a></div>'
 setPhoto(note.querySelector('img'),id);note.querySelector('a').href=nav[index].href+(index===0?'#objects':'')
 if(key==='event'){
 const frame=document.createElement('figure'),bar=document.createElement('nav')
 frame.className='seasonViews'
 bar.setAttribute('aria-label','Время года')
 note.querySelector('img').replaceWith(frame)
 note.querySelector('a').remove()
 note.querySelector('p').textContent='Найдите церковь на зимнем снимке и на весенней панораме. Летом спуститесь к зелёным берегам Ковды, а осенью взгляните на храм сквозь яркую листву.'
 const slides=[['Зима',6,'Усолье зимой. Фото А. Нестеренко'],['Весна',7,'Весенняя панорама Старого Усолья'],['Лето',14,'Зелёные берега реки летом'],['Осень',32,'Церковь за осенней листвой']].map(([name,id,alt],i)=>{
 const img=new Image(),btn=document.createElement('button')
 img.alt=alt;img.src=new URL('museum-'+id+'.jpg',base)
 btn.type='button';btn.textContent=name;btn.onclick=()=>{show(i);restart()}
 frame.append(img);bar.append(btn);return {img,btn}
 })
 frame.append(bar)
 let current=0,timer
 function show(i){current=i;slides.forEach(({img,btn},j)=>{img.classList.toggle('visibleSeason',i===j);img.setAttribute('aria-hidden',i!==j);btn.setAttribute('aria-pressed',i===j)})}
 function restart(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>{if(!document.hidden)show((current+1)%4)},5000)}
 show(0);restart()
 const h=note.querySelector('h2');h.id='seasons';h.style.scrollMarginTop='100px'}
 document.querySelector('main').append(note)
 if(key==='event'&&location.hash==='#seasons')window.addEventListener('load',()=>setTimeout(()=>note.querySelector('h2').scrollIntoView({behavior:'instant',block:'center'}),400),{once:true})
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();note.animate([{opacity:0,translate:'0 40px'},{opacity:1,translate:'0 0'}],{duration:900,easing:'ease-out'})}})
  io.observe(note)
 }
}
if($('#gallery .album')){
 const a=$('#gallery .album')
 for(const id of [5,13,31,15,18]){
  const el=document.createElement('button');el.type='button';el.dataset.full=src(id)
  el.innerHTML='<img loading="lazy" alt=""><span>'+photos[id]+'</span>'
  setPhoto(el.querySelector('img'),id)
  el.onclick=()=>{const dialog=document.querySelector('dialog');setPhoto(dialog.querySelector('img'),id);dialog.querySelector('p').textContent=photos[id];dialog.showModal()}
  a.append(el)
 }
}
all('#news .card img').forEach((img,i)=>setPhoto(img,[14,30,17][i]))
function makeBill(){
 const rail=$('.journal .bill')
 if(!rail)return
 const cards=[...rail.querySelectorAll('a')]
 if(!cards.length)return
 const nav=document.createElement('div'),popup=document.createElement('dialog')
 nav.className='datestrip';nav.setAttribute('role','group');nav.setAttribute('aria-label','Выбор даты')
 rail.after(nav);rail.id='meetings';rail.setAttribute('aria-label','Афиша мероприятий')
 popup.className='meeting';popup.setAttribute('aria-labelledby','meetingTitle');document.body.append(popup)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let active=0,visible=false,direction=1,timer,settle,lock=false,origin
 const gap=20
 const stride=()=>cards[0].getBoundingClientRect().width+gap
 const visibleCount=()=>Math.round((rail.clientWidth+gap)/stride())
 const limit=()=>Math.max(0,cards.length-visibleCount())
 const mark=i=>{active=i;[...nav.children].forEach((el,k)=>el.setAttribute('aria-current',String(i===k)))}
 function schedule(){
  clearTimeout(timer)
  if(!visible||document.hidden||popup.open||$('#reservation')?.open||reduced.matches||!limit())return
  timer=setTimeout(()=>{
   const x=Math.round(rail.scrollLeft/stride())
   if(x>=limit())direction=-1
   if(x===0)direction=1
   go(x+direction)
  },5400)
 }
 function go(i){
  lock=true;mark(i)
  rail.scrollTo({left:stride()*Math.min(limit(),i),behavior:reduced.matches?'instant':'smooth'})
  clearTimeout(settle);settle=setTimeout(()=>lock=false,850);schedule()
 }
 function open(i){
  const c=cards[i],p=program(c.querySelector('h3').textContent)
  if(!p)return
  clearTimeout(timer);origin=c;mark(i)
  popup.innerHTML='<button class="close-program" aria-label="Закрыть программу">×</button><h2 id="meetingTitle"></h2><strong></strong><p></p><ol></ol><p class="memo"></p>'
  popup.querySelector('h2').textContent=p[0]
  popup.querySelector('strong').textContent=c.querySelector('strong').textContent+' · '+p[3]
  popup.querySelector('p').textContent=p[4]
  p[5].forEach(text=>{const li=document.createElement('li');li.textContent=text;popup.querySelector('ol').append(li)})
  popup.querySelector('.memo').textContent=p[6]
  popup.querySelector('button').onclick=()=>popup.close()
  const join=document.createElement($('#reservation')?'button':'a')
  join.className='join-meeting'
  if($('#reservation')){
   join.textContent='Записаться'
   join.onclick=()=>{popup.close();window.openEventForm(c.dataset.event,p[0],c.dataset.time,origin)}
  }else{join.href='visit.html#visit';join.textContent='Контакты музея'}
  popup.append(join);popup.showModal();popup.scrollTop=0
 }
 cards.forEach((card,i)=>{
  const p=program(card.querySelector('h3').textContent)
  if(!p)return
  setPhoto(card.querySelector('img'),p[1])
  const meta=card.querySelector('span')||document.createElement('span')
  meta.textContent=p[2]+' · '+p[3];card.querySelector('h3').before(meta)
  const more=document.createElement('b');more.textContent='Программа встречи';const desc=document.createElement('p');desc.textContent=p[4];card.append(desc,more)
  const btn=document.createElement('button')
  btn.type='button';btn.textContent=card.querySelector('strong').textContent.split(',')[0]
  btn.onclick=()=>{go(i);open(i)}
  nav.append(btn)
  card.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();open(i)})
 })
 mark(0)
 popup.onclose=()=>{if(!$('#reservation')?.open)origin?.focus({preventScroll:true});schedule()}
 $('#reservation')?.addEventListener('close',schedule)
 rail.addEventListener('scroll',()=>{if(!lock)mark(Math.round(rail.scrollLeft/stride()));schedule()},{passive:true})
 for(const el of [rail,nav]){


  el.addEventListener('touchstart',()=>clearTimeout(timer),{passive:true})
  el.addEventListener('touchend',schedule);el.addEventListener('touchcancel',schedule)


 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.22}).observe(rail)
 document.addEventListener('visibilitychange',schedule)
 addEventListener('resize',()=>go(active))
}
makeBill()

all('.journal .grid .card img').forEach((img,i)=>setPhoto(img,[33,5,30][i]))
const source=$('#contact details')
if(source&&!source.querySelector('.collectionSources')){
 const block=document.createElement('p');block.className='collectionSources'
 block.innerHTML='Дополнительные фотографии музея<br>'+Object.entries(photos).map(([id,name])=>'<a href="'+museumSources[id]+'">'+name+'</a>').join(' · ')
 source.append(block)
}
})()
;(()=>{
 const exclude='script,style,textarea,input,pre,code,svg,noscript'
 function clean(node){
  if(node.nodeType===3){
   if(!node.parentElement?.closest(exclude)&&/[↗→←↓↑⟶➜›‹⇢]/.test(node.data))node.data=node.data.replace(/[↗→←↓↑⟶➜›‹⇢]/g,'')
   return
  }
  if(node.nodeType!==1||node.matches(exclude))return
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())clean(walker.currentNode)
 }
 clean(document.body)
 const up=document.querySelector('#contact .up')
 if(up)up.remove()
 const root=document.querySelector('#objects')
 function labels(){
  if(!root)return
  const list=[...root.querySelectorAll('.wheel .relic')]
  const active=list.findIndex(i=>i.classList.contains('chosen'))
  root.querySelectorAll('button[data-step]').forEach(btn=>{
   const step=Number(btn.dataset.step)
   const name=active<0||!btn.closest('.story')?(step<0?'Назад':'Далее'):list[(active+step+list.length)%list.length].dataset.name
   if(btn.textContent!==name)btn.textContent=name
  })
 }
 labels()
 if(root)new MutationObserver(labels).observe(root.querySelector('.wheel'),{subtree:true,attributes:true,attributeFilter:['class']})
 new MutationObserver(list=>{for(const r of list){if(r.type==='characterData')clean(r.target);else r.addedNodes.forEach(clean)}}).observe(document.body,{subtree:true,childList:true,characterData:true})
})()
