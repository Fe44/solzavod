;(()=>{
const root=document.querySelector('#contact .credits>details')
if(!root)return
const make=(tag,cls,name)=>{const a=document.createElement(tag);a.className=cls;if(name)a.textContent=name;return a}
const list=[...root.querySelectorAll('a')],license=list.find(a=>a.href.includes('creativecommons.org'))
const areas=make('div','sourceLibrary')
function group(name){
 const d=make('details','sourceGroup'),grid=make('div','sourceGrid')
 d.append(make('summary','',name),grid);areas.append(d)
 d.ontoggle=()=>{if(d.open)for(const sibling of areas.children)if(sibling!==d)sibling.open=false}
 return grid
}
const photos=group('Фотографии музея'),objects=group('3D-модели'),base=new URL('.',document.currentScript.src)
const sources=[
 ['10379051','Рассольная труба','Jack A. Biggs, capmsu',0],
 ['10304104','Деревянный черпак','turunmuseokeskus, Турку',3],
 ['21291621','Кристаллы галита','Музей соляных копей в Величке, RDW MIC',4],
 ['wooden_bucket','Деревянное ведро','Poly Haven',1],
 ['tied-burlap','Мешок из мешковины','tevy',5],
 ['studio_small','Студийное освещение','Poly Haven',null]]
function link(a){a.target='_blank';a.rel='noopener';return a}
for(const [id,title,author,i] of sources){
 const a=list.find(l=>l.href.includes(id));if(!a)continue
 const row=make('div','modelRow'),body=make('div','modelInfo'),im=make('div','miniArt')
 if(i!==null)im.style.backgroundImage='url("'+base+'front'+i+'.webp")'
 else im.classList.add('lightSample')
 a.textContent=title;body.append(link(a),make('span','',author))
 if((i===0||i===3)&&license){const line=make('span','','Адаптация · ');line.append(link(license.cloneNode(true)));body.append(line)}
 else body.append(make('span','','CC0'))
 row.append(im,body);objects.append(row)
}
const items=new Map()
for(const a of list){
 if(a===license||sources.some(([key])=>a.href.includes(key)))continue
 const label=a.textContent.replace(/↗/g,'').trim()
 if(!items.has(a.href))items.set(a.href,new Set())
 items.get(a.href).add(label)
}
const credit=make('p','museumBy','Тотемское музейное объединение')
photos.append(credit)
for(const [href,names] of items){
 const a=make('a','photoRef',[...names].join(' · '));a.href=href;photos.append(link(a))
}
root.replaceChildren(root.querySelector('summary'),areas)
})()


;(()=>{
 const key='solzavod_map_v1', days=180
 const frame=document.querySelector('.tm-yandex iframe[data-map-src]')
 const host=document.createElement('div')
 host.id='salt-privacy'
 document.body.append(host)
 const ui=host.attachShadow({mode:'open'})
 const icon='<svg width="37" height="37" viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true"><path d="M5 26l5-16 13-6 10 11-4 16-14 6zM10 10l10 10 13-5M20 20l-5 17M29 31l-9-11M30 7h8m-4-4v8"/></svg>'
 ui.innerHTML=`<style>
 :host{all:initial}
 section{position:fixed;z-index:2147483600;bottom:max(22px,env(safe-area-inset-bottom));right:24px;width:min(410px,calc(100vw - 48px));box-sizing:border-box;padding:24px 26px;background:#fff8eb;color:#322018;border-radius:20px;box-shadow:0 12px 55px #1f120b40,0 1px 5px #311b1114;font:14px/1.55 Manrope,Arial,sans-serif;max-height:85dvh;overflow:auto;animation:arrive .45s ease-out}
 [hidden]{display:none!important}
 header{display:flex;align-items:center;gap:12px;color:#8b4028}
 h2{color:#322018;font:600 32px/1 Estate,Georgia,serif;letter-spacing:-.03em;margin:0}
 p{margin:14px 0 19px;color:#554237;text-wrap:pretty}
 div{display:flex;gap:9px}
 button{cursor:pointer;font:600 14px/1.25 Manrope,Arial,sans-serif;transition:background .2s;color:inherit;border:0}
 div button{flex:1;background:#ede1ce;border-radius:12px;min-height:46px;padding:10px 6px}
 div button:hover{background:#e2d0b6}
 div button:last-child{background:#803d29;color:#fff9ef}
 div button:last-child:hover{background:#602c1c}
 button:focus-visible{outline:3px solid #bc753f;outline-offset:3px}
 #close{margin-left:auto;font:24px/1 Arial;background:none;padding:6px}
 @keyframes arrive{from{opacity:0;transform:translateY(12px)}}
 @media(max-width:520px){section{right:12px;bottom:max(12px,env(safe-area-inset-bottom));width:calc(100vw - 24px);padding:19px;border-radius:17px}h2{font-size:28px}div button{font-size:13px}p{margin:11px 0 15px}}
 @media(prefers-reduced-motion:reduce){section{animation:none}}
 </style><section hidden role="region" aria-labelledby="cookieTitle"><header>${icon}<h2 id="cookieTitle">Карта и cookie</h2><button id="close" aria-label="Закрыть настройки">×</button></header><p>Яндекс Карты могут использовать cookie. Разрешите загрузить карту в разделе «Как добраться» или выберите маршрут по ссылке. Ваш выбор сохраним на 180 дней.</p><div><button id="no">Без карты</button><button id="yes">Разрешить карту</button></div></section>`
 const box=ui.querySelector('section'),open=document.createElement('button')
 open.type='button';open.textContent='Настройки cookie'
 open.style.cssText='all:unset;display:inline-block;cursor:pointer;font:550 14px Manrope,Arial,sans-serif;color:#ecd5b7;padding:8px 0'
 open.onfocus=()=>open.style.outline='2px solid currentColor'
 open.onblur=()=>open.style.outline=''
 const foot=document.querySelector('#contact .footData')||document.querySelector('footer')||document.body
 foot.append(open)
 let choice=''
 try{choice=document.cookie.split('; ').find(v=>v.startsWith(key+'='))?.split('=')[1]||''}catch{}
 let prior,placeholder
 function show(from){prior=from;box.hidden=false;if(from)ui.querySelector('#no').focus({preventScroll:true})}
 function hide(){box.hidden=true;if(prior?.isConnected)prior.focus({preventScroll:true});prior=null}
 open.onclick=()=>show(open)
 if(frame){
  placeholder=document.createElement('div')
  placeholder.style.cssText='padding:clamp(28px,6vw,78px) 20px;text-align:center;background:#ebdfcb;color:#47291d;font:16px/1.55 Manrope,Arial,sans-serif'
  placeholder.innerHTML=icon+'<div style="font:600 32px Estate,Georgia,serif;margin:10px 0">Варницы на карте</div>Чтобы увидеть карту, разрешите загрузку Яндекс Карт.<br><button type="button" style="border:0;border-radius:12px;background:#783b29;color:#fff8e9;cursor:pointer;font:600 15px Manrope,Arial;padding:14px 22px;margin-top:18px">Настройки cookie</button>'
  const btn=placeholder.querySelector('button');btn.onclick=()=>show(btn)
  frame.before(placeholder)
 }
 function render(){
  if(!frame)return
  const allowed=choice==='yes'
  placeholder.hidden=allowed;placeholder.style.display=allowed?'none':'block'
  frame.style.setProperty('display',allowed?'block':'none','important')
  if(allowed){if(!frame.hasAttribute('src'))frame.src=frame.dataset.mapSrc}
  else frame.removeAttribute('src')
 }
 function choose(value){
  choice=value
  try{document.cookie=key+'='+choice+'; Max-Age='+days*86400+'; Path='+new URL('.',location.href).pathname+'; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}catch{}
  hide();render()
 }
 ui.querySelector('#no').onclick=()=>choose('no')
 ui.querySelector('#yes').onclick=()=>choose('yes')
 ui.querySelector('#close').onclick=hide
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)hide()})
 render();if(!['yes','no'].includes(choice))show()
})()
