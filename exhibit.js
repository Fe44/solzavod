(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],base=new URL('.',document.currentScript.src),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const header=$('body>header')
if(header){
function bar(){header.classList.toggle('floatingBar',(document.body.classList.contains('inside')||scrollY>innerHeight*.66)&&!document.querySelector('#game:not([hidden])'))}
addEventListener('scroll',bar,{passive:true});bar()
}
function swap(s,n,alt){
 const i=typeof s==='string'?$(s):s
 if(!i)return
 i.removeAttribute('srcset');i.src=base+(typeof n==='number'?'museum-'+n+'.jpg':'totma-'+n+'-1024x768.jpg');i.alt=alt
}
const compare=$('.glass input')
if($('.edition'))swap('.bothBanks .glass img:first-child','p23_7','Восстановленные постройки у колодца')
if(compare){
 const glass=compare.parentElement,frames=[...glass.querySelectorAll('img')].reverse()
 const panel=glass.closest('.bothBanks')
 const choices=document.createElement('div')
 choices.className='eraSwitch'
 choices.setAttribute('role','group')
 choices.setAttribute('aria-label','Выберите время')
 const emblem=$('header .brand svg')?.cloneNode(true)
 const buttons=['Восстановление','Сейчас'].map((label,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=label
 b.onclick=()=>choose(i)
 return b
 })
 function choose(i){
 buttons.forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));frames[k].classList.toggle('eraActive',i===k);frames[k].setAttribute('aria-hidden',String(i!==k))})
 }
 choices.append(buttons[0],emblem||document.createTextNode('✦'),buttons[1])
 glass.className='eraPhoto'
 glass.replaceChildren(...frames)
 glass.after(choices)
 frames.forEach(im=>{im.loading='eager';im.draggable=false})
 panel.querySelector('p').textContent='От первых венцов сруба до готовых построек. Выберите время под фотографией или проведите по снимку, чтобы увидеть, как изменились Варницы.'
 let start
 glass.onpointerdown=e=>{start=e.clientX;glass.setPointerCapture(e.pointerId)}
 glass.onpointerup=e=>{const d=e.clientX-start;choose(Math.abs(d)>28?Number(d<0):Number(!frames[1].classList.contains('eraActive')))}
 choices.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const i=Number(e.key==='ArrowRight');choose(i);buttons[i].focus()}}
 choose(1)
}

if($('.edition')){
 swap(all('.moment img')[2],'p29_1','Вечерняя встреча в Варницах')
 swap('.journal .feature>img',18,'Пар над чреном в сумерках')
}
if($('.past')){
 swap('#about figure img',7,'Старое Усолье с высоты')
 swap('#timeline article:nth-of-type(2) img',36,'Церковь Воскресения в Варницах')
 swap('#timeline article:nth-of-type(3) img',13,'Макет Усолья')
 swap($('.past .chapter:last-child .triptych img:nth-child(2)')||all('.past .chapter:last-child img')[1],'p23_7','Варницы у колодца')
 const panel=document.createElement('section')
 panel.className='albumHistory'
 panel.innerHTML='<h3>Дом, где собирались художники</h3><p>Кокоревы были последними владельцами Тотемского солеваренного завода. У семьи есть и другая история, которую можно прочесть по картинам. С Кокоревыми дружили Анна Каринская и Феодосий Вахрушов. Оба художника писали их усадьбу.</p><p>В 1898–1902 годах Александр Кокорев был городским головой Тотьмы. Его жена Анна Павловна в 1870 году стала руководить женским училищем. Загляните в семейный альбом музея, чтобы увидеть лица людей, чья фамилия встречается в истории Варниц.</p><a target="_blank" rel="noopener" href="https://collections.totmamuz.ru/entity/ALBUM/3732406?index=14">Альбом семьи Кокоревых</a>'
 $('#timeline').after(panel)
}
if($('.past')){
 const plate=$('#about figure'),img=plate?.querySelector('img')
 if(img){
 const view=document.createElement('div');view.className='photoMap'
 const cap=plate.querySelector('figcaption')||document.createElement('figcaption')
 plate.prepend(view);view.append(img);plate.append(cap)
 const stops=[[18,72,'Суморинский мост','С моста удобно сравнить оба берега. Проследите глазами, как река огибает склон.'],[59,30,'Церковь Воскресения','На склоне возвышается церковь Воскресения у Соляных Варниц. Само её название сохранило память о промысле.'],[76,66,'У воды','Ниже домов видна узкая полоса воды. Именно у берега стоит искать деревянные кольца старых труб.']]
 stops.forEach(([x,y,name,blurb],i)=>{
 const b=document.createElement('button');b.type='button';b.style.left=x+'%';b.style.top=y+'%';b.textContent=i+1;b.setAttribute('aria-label',name)
 b.onclick=()=>{for(const t of view.querySelectorAll('button'))t.setAttribute('aria-pressed',String(t===b))
 const strong=document.createElement('strong');strong.textContent=name;cap.replaceChildren(strong,blurb)}
 view.append(b)
 })
 cap.setAttribute('aria-live','polite');view.querySelector('button').click()
 }
 const a=$('.albumHistory')
 a.insertAdjacentHTML('beforeend','<details><summary>Предание о соли на Леденьге</summary><p>В Тотемском уезде рассказывали, что в Спасском погосте, на реке Леденьге, соль вываривали уже в XV веке. Это местное предание о соседнем промысле. К истории самих Варниц исследователи подошли иначе — дату рубки деревьев для труб им подсказали годичные кольца.</p><a href="https://www.booksite.ru/fulltext/izistorii/text.pdf#page=14" target="_blank" rel="noopener">Из истории Тотьмы · с. 14</a></details>')
}


if($('#news')){swap($('.cover>img'),32,'Церковь Воскресения у Варниц')}
if($('#gallery')){
 const dialog=$('#gallery dialog'),im=dialog.querySelector('img'),bar=document.createElement('div')
 bar.className='photoControls';bar.innerHTML='<button type="button">Ранее</button><span aria-live="polite"></span><button type="button">Дальше</button>'
 dialog.append(bar)
 let active,down
 const visible=()=>all('#gallery .album button:not([hidden])')
 all('#gallery .album button').forEach(b=>b.addEventListener('click',()=>{
 active=b;bar.querySelector('span').textContent=(visible().indexOf(b)+1)+' / '+visible().length
 if(motion)im.animate([{opacity:.25,scale:.98},{opacity:1,scale:1}],{duration:420})
 }))
 function go(d){const a=visible();a[(a.indexOf(active)+a.length+d)%a.length]?.click()}
 bar.firstChild.onclick=()=>go(-1);bar.lastChild.onclick=()=>go(1)
 dialog.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}})
 im.onpointerdown=e=>{down=e.clientX;im.setPointerCapture(e.pointerId)}
 im.onpointerup=e=>{if(Math.abs(e.clientX-down)>48)go(e.clientX<down?1:-1)}
 im.ondragstart=()=>false
}
all('#event .reserve-row').forEach((row,i)=>{
 const styles=['#462f26','#38422c','#682821','#514232','#34221c','#582f28']
 row.style.background=styles[i];row.style.color='#fff2dd'
 const img=row.querySelector('img')
 img.style.objectPosition=['center','50% 63%','center','center','50% 30%','center'][i]
 const s=row.querySelector('strong')
 if(s)s.style.background='linear-gradient('+styles[i]+'dd,transparent)'
})
})()

;(()=>{
const art=[
'M8 16 24 6l16 10v17L24 43 8 33zM8 16l16 9 16-9M24 25v18M16 11l16 10v8l-8 5-8-5v-8l16-10',
'M5 37c5-14 30-7 32-19S15 19 18 7M7 43c11-12 38-9 36-26M4 23l7-13 6 13zm7 0v7',
'M6 22h36l-4 11H10zM14 39h20M16 17c7-6-5-7 0-13m9 13c6-6-5-7 0-13m9 13c6-6-5-7 0-13',
'M33 28l10 12-4 3-11-11M35 20A15 15 0 1 1 5 20a15 15 0 1 1 30 0M11 20a9 9 0 1 0 18 0 9 9 0 1 0-18 0M18 20a3 3 0 1 1 6 0 3 3 0 1 1-6 0',
'M7 17h34v23H7zM11 17V9h26v8M7 24h34M19 24v6h10v-6M24 30v5',
'M4 11 17 6l14 5 13-5v31l-13 5-14-5-13 5zM17 6v31m14-26v31M8 29c9-16 21 5 31-13']
document.querySelectorAll('#event .reserve-row .event').forEach((a,i)=>{
 if(!art[i])return
 const icon=document.createElement('span');icon.className='emblemPrint';icon.setAttribute('aria-hidden','true')
 icon.innerHTML='<svg viewBox="0 0 48 48" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+art[i]+'"/></svg>'
 a.querySelector('div').prepend(icon)
})
const area=document.querySelector('.readingRoom')
if(area){
 const im=document.querySelector('.cover img')
 if(im){
 const id=area.querySelector('.objectPlate img')?.src.match(/museum-(\d+)/)?.[1]
 im.src=new URL('museum-'+({'3':14,'21':5,'22':30}[id]||7)+'.jpg',document.currentScript.src)
 im.alt=''
 }
}
})()
