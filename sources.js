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
