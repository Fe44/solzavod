const toggleNav=document.querySelector('.menuToggle');
if(toggleNav)toggleNav.onclick=()=>{const open=toggleNav.getAttribute('aria-expanded')!=='true';toggleNav.setAttribute('aria-expanded',String(open));toggleNav.textContent=open?'Закрыть ×':'Меню ☰'};
(()=>{
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function select(btn,panel){
 const group=all(btn);group.forEach((b,i)=>b.onclick=()=>{group.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));all(panel).forEach((a,j)=>a.hidden=i!==j)})
}
select('.dates button','#timeline article');select('.tm-rail button','.tm-stop');
const log=()=>{};
const share=one('#shareAward'),winner=one('#winner'),paper=one('#diploma'),status=one('#awardStatus');
if(!share)return;one('#saveAward').addEventListener('click',()=>log('download'));
winner.addEventListener('input',()=>share.disabled=one('#saveAward').disabled);
share.onclick=async()=>{
 if(!winner.value.trim()||one('#saveAward').disabled)return;
 log('share');try{
 const blob=await new Promise(r=>paper.toBlob(r,'image/png'));const file=new File([blob],'Мастер-солевар.png',{type:'image/png'});
 if(navigator.canShare?.({files:[file]})){await navigator.share({title:'Смена солевара',files:[file]});return}
 if(navigator.clipboard?.write&&window.ClipboardItem){await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);status.textContent='Грамота с именем скопирована. Вставьте её в сообщение сочетанием Ctrl + V.';return}
 }catch(e){if(e.name==='AbortError')return}
 status.textContent='В этом браузере выберите «Скачать грамоту» и прикрепите PNG к сообщению.';
};
one('#copyResult').onclick=async()=>{log('share');const copy=one('#resultText');copy.hidden=false;copy.select();try{await navigator.clipboard.writeText(copy.value);status.textContent='Текст результата скопирован без имени.'}catch{status.textContent='Нажмите Ctrl + C, чтобы скопировать результат.'}};
})();

