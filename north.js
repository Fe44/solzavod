(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],base=new URL('.',document.currentScript.src),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const nav=all('header #primary a'),pic=i=>base+'museum-'+i+'.jpg'
function make(tag,cl,html){let el=document.createElement(tag);el.className=cl;el.innerHTML=html;return el}
const cover=$('main>.hero,main>.cover'),footer=$('#contact')
if(footer){
const shore=make('div','lastLight','<img loading="lazy" src="'+base+'totma-p23_3-1024x768.jpg" alt="Варницы в сумерках"><span aria-hidden="true">Сользавод</span>')
footer.before(shore)
}
const host=$('#finds')||$('#timeline')
if(host){
const panel=make('section','bothBanks','<div><h2>Варницы <em>тогда и сейчас</em></h2><p>На одном снимке мастера ещё укладывают брёвна. На другом уже можно пройти между срубами. Передвиньте разделитель и сравните, как менялись Варницы.</p></div><div class="glass"><img loading="lazy" src="'+base+'totma-53-1024x768.jpg" alt="Деревянные постройки музея"><img loading="lazy" src="'+base+'totma-p26_4-1024x768.jpg" alt="Мастера на строительстве сруба"><span>Восстановление</span><span>Сейчас</span><i></i><input aria-label="Сравнить два вида Варниц" type="range" min="0" max="100" value="48"></div>')
host.after(panel)
const slider=panel.querySelector('input')
slider.oninput=()=>panel.style.setProperty('--divide',slider.value+'%')
}
const history=$('#timeline')
if(history){
history.insertAdjacentHTML('beforeend','<aside class="folio"><img loading="lazy" src="'+pic(11)+'" alt="Вагонетки с солью на пути в амбар"><div><h3>От варницы до амбара</h3><p>Присмотритесь к колёсам под грузом. На этом архивном снимке XX века соль везут по рельсам. А теперь найдите на старом плане Тотьмы реку. Каким путём тяжёлый груз мог отправиться дальше?</p><a target="_blank" rel="noopener" href="https://etomesto.com/map-vologda_totma-1794/">План Тотьмы 1794 года</a><a target="_blank" rel="noopener" href="https://www.prlib.ru/section/2062321">Карты из Президентской библиотеки</a></div></aside>')
}
const articles=[
['Соберите свой маршрут','Что искать у самой воды',3,'С берега легко принять тёмный круг в воде за обычный пень. Присмотритесь к краю. Почему внутри него вода?','Перед вами верхний срез трубы. Мастер выбирал толстый ствол, вынимал сердцевину и получал длинный деревянный канал. По нему из глубины поднимали рассол.','Теперь посмотрите на колодец-журавль. Один конец жерди опускается к воде, другой поднимается. Представьте, сколько раз нужно было проделать это движение, чтобы наполнить чрен.',2,'Пройти путь соли'],
['История Варниц в четырёх датах','Зубья, которые врезались в землю',21,'В музейной витрине лежит железное кольцо с острыми зубьями. Что оно делало на солеваренном заводе Кокорева?','Это венец бура. Пока рассол оставался под землёй, ни печь, ни огромный чрен мастеру не помогли бы. Сначала предстояло пробиться к солёной воде.','Представьте след, который оставляли зубья при каждом обороте. В готовую скважину опускали деревянную трубу. Такие трубы пережили сами варницы и помогли исследователям датировать промысел.',1,'Посмотреть находки'],
['Как получить грамоту','Сколько соли в прозрачной воде?',22,'Перед вами ареометр с солеваренного завода Кокорева. На первый взгляд его легко спутать с термометром. Разгадка в том, как им пользуются.','Ареометр опускают в жидкость и отпускают. Чем плотнее рассол, тем выше всплывает прибор. Уровень воды на шкале подсказывает плотность.','Зачем это знать солевару? Из двух одинаковых вёдер более крепкий рассол даст больше соли. А чтобы добраться до кристаллов, всё равно придётся разжечь печь.',7,'Попробовать себя в варнице']]
const get=t=>articles.find(a=>t.includes(a[0]))
function photo(img,a){if(!img)return;img.removeAttribute('srcset');img.src=pic(a[2]);img.alt=a[1]}
all('#news .card').forEach(el=>{
const h=el.querySelector('h3'),a=get(h.textContent)
if(!a)return
h.textContent=a[1];photo(el.querySelector('img'),a)
while(h.nextSibling)h.nextSibling.remove()
el.append(a[3])
})
const detail=$('main .split.story>div'),title=$('main h1')
if(detail){
const a=get(detail.textContent+' '+title?.textContent)
if(a){
document.title=a[1]+' · Сользавод'
all('main h1').forEach(h=>h.textContent=a[1])
all('main .cover img,main .split.story>img').forEach(im=>photo(im,a))
const target=detail.querySelector('.btn')
detail.querySelectorAll('p').forEach(p=>p.remove())
for(let i=3;i<6;i++)detail.insertBefore(make('p','',a[i]),target)
if(target&&nav[a[6]]){target.href=nav[a[6]].href;target.textContent=a[7]}
}}
const leads=[
['#gallery','На одном снимке пар почти скрывает людей у чрена. На другом вся добытая соль умещается на краю деревянной лопатки. Откройте фотографии, чтобы разглядеть детали.'],
['#path','Сначала прислушайтесь к колодцу. Затем загляните в варницу и проследите, куда с лопатки стекают последние капли рассола.'],
['#event','Для первой встречи с Варницами подойдёт прогулка. Если хочется поработать руками, выберите мастерскую. В программе каждой встречи есть время и продолжительность.'],
['#news','Три короткие истории о том, что можно заметить у воды и в музейной витрине.'],
['#visit','Начните с берега Ковды. Оттуда легче понять, почему колодец, варница и амбар стоят так близко друг к другу.'],
['#quiz','Что важнее в варнице — сильный огонь или терпение? Разберитесь в ремесле, а затем попробуйте провести свою смену.']]
for(const [id,t] of leads){const h=$('main>'+id);if(h)h.prepend(make('p','northLead',t))}
const stops={
'Рассольная труба':['Почему воду поднимают даже рядом с рекой?','Для варки нужна вода, которая успела растворить подземную соль. Взгляните на деревянное кольцо у берега. Видимая часть трубы заканчивается у самой воды, а всё самое важное скрыто под землёй.','Проследите за движением ведра. На противоположном конце длинной жерди висит противовес. Когда ведро идёт вверх, груз опускается и помогает человеку поднять рассол.'],
'Варница':['Почему чрен похож на огромный противень?','Представьте, что вы разлили воду из кружки по блюдцу. Объём остался прежним, зато у воды стало больше открытой поверхности. Этим и удобен широкий чрен.','Над печью стоит пар. С каждой минутой воды в чрене всё меньше, а рассол всё крепче. Наконец на дне появляются кристаллы. Их подхватывают лопаткой и дают жидкости стечь обратно.'],
'Амбар':['Чего боится готовая соль?','В начале пути вода помогла достать соль из земли. В конце от той же воды приходится беречь весь запас. Несколько капель на ладони снова превратят кристаллы в рассол.','Теперь оглянитесь на путь от колодца. Большая часть воды ушла с паром. В дорогу отправлялась сухая соль.']}
const stop=stops[title?.textContent.trim()]
if(stop&&detail&&detail.querySelector('blockquote')){
const p=detail.querySelector('p');p.textContent=stop[1];p.after(make('p','',stop[2]));detail.querySelector('blockquote').remove();p.before(make('h2','stopTitle',stop[0]))
}
if($('main>.hero')&&$('#salt-day')){
document.body.classList.add('edition')
const txt=(sel,t)=>{const e=$(sel);if(e)e.textContent=t}
txt('.hero p','Варницы под Тотьмой. Здесь соль добывали из воды, а историю промысла прочли по кольцам деревьев.')
txt('#objects .words p','Поверните коллекцию и выберите предмет. У каждого своя роль в пути от рассола до кристалла.')
txt('#kovda .sidepaper p','У самой воды темнеет деревянное кольцо. С берега оно похоже на пень. Загляните внутрь — перед вами устье старой рассольной трубы.')
txt('.journal .feature p','У колодца нужна сноровка, у печи — терпение. Поднимите рассол, удержите жар и соберите первую соль. В конце смены вас ждёт именная грамота.')
txt('.bothBanks p','Слева мастера поднимают стены сруба. Справа по настилу уже идут к варнице. Сдвиньте разделитель, чтобы увидеть оба снимка целиком.')
const heads=all('.journal .journalhead')
heads[1].querySelector('h2').innerHTML='Встречи <em>в Варницах</em>'
heads[2].querySelector('h2').innerHTML='Из дневника <em>проекта</em>'
const times=['M2 19h36M5 24h30M11 19a9 9 0 0 1 18 0M20 2v4M7 6l3 3M33 6l-3 3','M20 2v4m0 20v4M6 16h4m20 0h4M10 6l3 3m14 14 3 3M10 26l3-3M27 9l3-3M27 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0','M23 3a13 13 0 1 0 10 20A15 15 0 0 1 23 3ZM32 4v8m-4-4h8']
all('.hours button:not(.dayPause)').forEach((el,i)=>el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 40 32" width="38" height="32" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="'+times[i]+'"/></svg>'))
all('.moment article').forEach((el,i)=>{
el.querySelector('h3').after(make('p','shiftCopy',[
'На конце длинной жерди покачивается ведро. Ещё одно движение, и солёная вода польётся в деревянный жёлоб.',
'Над чреном поднимается пар. Вода уходит, рассол становится крепче. Скоро на дне покажутся первые кристаллы.',
'Соль уже на лопатке. Осталось дать рассолу стечь и перенести добычу под крышу амбара.'
][i]))
el.querySelector('a').textContent=['У колодца','Внутри варницы','В амбаре'][i]
})
const calendar=$('.datestrip')
calendar.querySelectorAll('button').forEach(btn=>{
const parts=btn.textContent.trim().split(/\s+/)
if(parts.length===2)btn.innerHTML='<strong>'+parts[0]+'</strong><span>'+parts[1]+'</span>'
})
const quest=$('.journal .feature')
quest.querySelector('h2').innerHTML='Сможете<br>сварить <em>соль?</em>'
const weekend=$('.weekend')
weekend.id='weekend'
weekend.querySelector('h2').innerHTML='В гости<br>в <em>Варницы</em>'
weekend.querySelector('p').innerHTML='Музей «Соль Тотемская»<br>Деревня Варницы, ул. Кокаревский Сад, 1Б'
weekend.querySelector('div a').textContent='Открыть карту'
const mark=$('header .brand svg')?.cloneNode(true)
if(mark){mark.removeAttribute('style');mark.classList.add('woodMark');weekend.querySelector('article').prepend(mark)}
}

if(motion){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.animate([{clipPath:'inset(12% 0 0)',opacity:.25,translate:'0 24px'},{clipPath:'inset(0)',opacity:1,translate:'0 0'}],{duration:940,easing:'cubic-bezier(.16,.76,.25,1)'})}}))
all('.glass,.folio,.lastLight,#news .card,#event .reserve-row,.album button,.chapter img,#path .card').forEach(e=>io.observe(e))
const objects=$('#objects')
if(objects){
const dust=make('div','dustBank','')
for(let i=0;i<36;i++){const dot=make('i','','');dot.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*99+'%;width:'+(2+Math.random()*5)+'px;--drift:'+(Math.random()*110-55)+'px';dust.append(dot)}
objects.prepend(dust)
let raf
function light(){raf=0;const r=objects.getBoundingClientRect(),t=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)))
dust.style.setProperty('--travel',t);document.body.style.setProperty('--dusk',Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight)))}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(light)},{passive:true});light()
}}
})()
