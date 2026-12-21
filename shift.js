(()=>{
const el=id=>document.getElementById(id),cv=el('yard');if(!cv)return;
const c=cv.getContext('2d'),act=el('act'),guide=el('guide'),tally=el('tally'),stage=el('stage');
c.scale(2,2);
let s,n,held,y,heat,dry,bags,drag,selected,wait,clock=0,prev=0,tx=0,ty=0;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
let ac,bus,noise,enabled=true,nextSound=0;
const fx=el('fx');
function arm(){
 if(!enabled)return;
 if(!ac){
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 ac=new A();bus=ac.createGain();bus.gain.value=.5;bus.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 }
 if(ac.state==='suspended')ac.resume()
}
fx.onclick=()=>{enabled=!enabled;fx.textContent=enabled?'Звук включён':'Звук выключен';fx.setAttribute('aria-pressed',String(enabled));if(enabled)arm();if(bus)bus.gain.setTargetAtTime(enabled?.5:0,ac.currentTime,.015);if(enabled)splash()};
el('game').addEventListener('pointerdown',arm);el('game').addEventListener('keydown',arm);
function voice(type,f,end,dur,vol,delay=0,q=1){
 if(!enabled||!ac||document.hidden)return;
 let t=ac.currentTime+delay,g=ac.createGain(),v=type==='noise'?ac.createBufferSource():ac.createOscillator(),src=v;
 if(type==='noise'){v.buffer=noise;src=ac.createBiquadFilter();src.type='bandpass';src.Q.value=q;v.connect(src)}else v.type=type;
 src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(end,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.018,dur*.08));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 src.connect(g);g.connect(bus);if(type==="noise")v.start(t,Math.random());else v.start(t);v.stop(t+dur+.01);
}
function splash(k=1){
 voice('noise',650,2800,.68,.5*k);voice('noise',2200,370,.82,.39*k,.11);
 for(let i=0;i<14;i++){let f=230+Math.random()*730;voice('sine',f,f*1.9,.05+Math.random()*.11,.05*k,Math.random()*.56)}
}
function creak(k=1){
 voice('noise',210,72,.3,.49*k);voice('sine',108,48,.19,.16*k);
 let f=240+Math.random()*110;for(let i=0;i<9;i++){let a=f+Math.sin(i*.65)*72;voice('triangle',a,a*1.12,.096,.065*k,.022*i);voice('noise',a*3,a*2,.1,.18*k,.021*i,6)}
}
function ambience(){
 if(!ac||!enabled||clock<nextSound)return;
 nextSound=clock+.13+Math.random()*.14;
 if(s===1&&!harvest){
 let a=.25+heat/120;voice('noise',220,123,.83,.31*a);voice('noise',1300,3700,.54,.055*a);
 for(let i=0;i<3;i++)voice('noise',800+Math.random()*3800,290,.017+Math.random()*.071,Math.random()*.42*a,Math.random()*.22);
 }else if(s===0&&held&&!ready&&!wait){creak(.38);nextSound=clock+.58}
 else if(s===2&&drag){creak(.52);nextSound=clock+.43}
}
let ready=false,harvest=false,scoops=0,aim=0,order=[],attempts=0;
function orderText(){return 'Перенесите мешок № '+order[n]+' в амбар. Порядок погрузки: '+order.join(' → ')+'.'}
function task(){
 if(s===0&&ready){
 if(Math.abs(aim-.5)>.18){guide.textContent='Не попали в чан. Нажмите, когда метка войдёт в светлую зону.';splash(.3);return}
 splash();n++;wait=1.35;ready=false;held=false;act.textContent='Поднимать ведро';guide.textContent=n===3?'Чан полон! Переносим рассол в варницу.':'Рассол в чане! Опускаем ведро…';update()
 }else if(s===1&&harvest){
 if(Math.abs(aim-.5)>.19){guide.textContent='Подведите лопатку к центру светлой зоны и попробуйте ещё раз.';return}
 voice('noise',2800,470,.51,.29);scoops++;guide.textContent='Собрано порций: '+scoops+' из 3.';wait=scoops===3?1:.45;update()
 }
}
function marker(){
 let x=190+420*aim;
 rect(170,313,460,53,'#21160de6',17);rect(190,338,420,5,'#927961',3);rect(325,328,150,25,'#b3d18c',6);dot(x,340,9,milk);
 if(harvest){beam(x,230,x+95,306,9,'#895837');beam(x,227,x+95,303,3,'#c59f70');poly('#d5b078',x-24,210,x+14,214,x+16,237,x-19,233);oval(x-5,221,15,5,milk)}
}
function setupAward(){
const panel=el('award'),paper=el('diploma'),input=el('winner'),save=el('saveAward'),printBtn=el('printAward'),status=el('awardStatus');
const name=()=>input.value.replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').trim().replace(/\s+/gu,' ');
let date,base;
const wine='#883720',ink='#35251d',ochre='#a47b40',cream='#fff5db';
function render(){
 const person=name();save.disabled=printBtn.disabled=!person;status.textContent='';
 const ctx=paper.getContext('2d');ctx.setTransform(3508/1400,0,0,2480/990,0,0);
 const line=(pts,col=ochre,w=1)=>{ctx.beginPath();for(let i=0;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()};
 const label=(str,x,y,size,color=ink,font='Georgia',style='',max=1080)=>{
 ctx.font=style+' '+size+'px '+font;let width=ctx.measureText(str).width;
 if(width>max)ctx.font=style+' '+(size*max/width)+'px '+font;
 ctx.textAlign='center';ctx.fillStyle=color;ctx.fillText(str,x,y,max)};
 function diamond(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.68,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.68,y);ctx.fill()}
 if(!base){
 let g=ctx.createRadialGradient(700,435,80,700,460,880);g.addColorStop(0,'#fffcf2');g.addColorStop(1,'#eee0bc');ctx.fillStyle=g;ctx.fillRect(0,0,1400,990);
 for(const [a,w,col] of [[25,4,wine],[34,1,ochre],[52,1.5,ochre],[60,1,wine]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.strokeRect(a,a,1400-a*2,990-a*2)}
 for(let j=0;j<4;j++){ctx.save();ctx.translate(j%2?1340:60,j>1?930:60);ctx.scale(j%2?-1:1,j>1?-1:1);
 for(let k=0;k<2;k++){line([0,72,25,48,25,25,48,25,72,0],wine,2);line([9,100,9,65,41,33,65,33,98,0],ochre,1);diamond(15,15,9,wine);ctx.transform(0,1,1,0,0,0)}ctx.restore()}
 label('ТОТЬМА     /     ВАРНИЦЫ',700,123,20,wine,'Arial','bold');
 for(let i=0;i<11;i++)diamond(550+i*30,163,i===5?13:4,ochre);
 label('ГРАМОТА',700,285,112,wine);
 label('Мастер-солевар',700,361,57,ink,'Georgia','italic');
 label('Н А Г Р А Ж Д А Е Т С Я',700,439,19,ochre,'Arial','bold');
 line([180,603,1220,603]);diamond(700,603,7,wine);
 label('за успешное прохождение игры «Смена солевара»',700,663,33);
 label('Подъём рассола     •     Выварка соли     •     Хранение в амбаре',700,710,23,wine);
 label('Сользавод',315,821,36,ink,'Georgia','italic');line([154,840,476,840]);
 label('ВОЗВРАЩЕНИЕ СМЫСЛОВ',315,874,16,ochre,'Arial','bold');
 label(date,1085,820,30);line([924,840,1246,840]);label('ДАТА ПРОХОЖДЕНИЯ',1085,874,16,ochre,'Arial','bold');
 ctx.save();ctx.translate(700,824);ctx.rotate(-.08);
 for(let i=0;i<48;i++){ctx.rotate(Math.PI/24);diamond(0,74,9,wine)}
 for(const [r,col] of [[76,wine],[69,cream],[67,wine],[60,cream],[59,wine]]){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
 line([-43,0,0,-34,43,0],cream,4);line([-32,-6,-32,23,32,23,32,-6],cream,3);
 for(let i=-1;i<=1;i++)line([i*21-8,20,i*21-8,0,i*21+8,0,i*21+8,20],cream,1.7)
 diamond(0,-14,7,cream);for(let i=-1;i<=1;i++)diamond(17*i,38,5,cream);ctx.restore();
 base=document.createElement('canvas');base.width=paper.width;base.height=paper.height;base.getContext('2d').drawImage(paper,0,0)
 }else ctx.drawImage(base,0,0,1400,990);
 const str=person||'Ваше имя';ctx.font='italic 73px Georgia';
 if(ctx.measureText(str).width>1460&&str.includes(' ')){
 const words=str.split(' ');let split=1,dist=Infinity;
 for(let i=1;i<words.length;i++){let d=Math.abs(words.slice(0,i).join(' ').length-str.length/2);if(d<dist){dist=d;split=i}}
 const lines=[words.slice(0,split).join(' '),words.slice(split).join(' ')];
 ctx.font='italic 57px Georgia';const size=Math.min(57,...lines.map(x=>57*1060/ctx.measureText(x).width));
 lines.forEach((v,i)=>label(v,700,511+i*61,size,ink,'Georgia','italic'))
 }else label(str,700,548,73,person?ink:'#a7987c','Georgia','italic',1060);
 paper.setAttribute('aria-label','Грамота «Мастер-солевар» — '+str+' — '+date)
}
input.oninput=render;
save.onclick=()=>{
 if(!name())return;
 const file='Грамота — Мастер-солевар — '+name().replace(/[\\/:*?"<>|]/g,'-')+'.png';
 paper.toBlob(blob=>{if(!blob){status.textContent='Не удалось создать PNG. Попробуйте печать в PDF.';return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);status.textContent='Грамота подготовлена. Проверьте загрузки браузера.'},'image/png')
};
printBtn.onclick=()=>{if(name())window.print()};
return won=>{
 panel.hidden=!won;input.value='';base=null;
 if(!won){paper.width=1;paper.height=1;return}
 paper.width=3508;paper.height=2480;date=new Date().toLocaleDateString('ru-RU',{year:'numeric',month:'long',day:'numeric'});render();
 panel.scrollIntoView({block:'start',behavior:'smooth'});
}
}
const setAward=setupAward();
function enter(i){
 setAward(i===3);
ready=harvest=false;scoops=0;attempts=0;order=[2,3,1];if(Math.random()<.5)order=[3,1,2];
 s=i;held=false;n=0;y=0;dry=0;heat=20;drag=null;selected=-1;wait=0;
 bags=[100,238,376].map((x,i)=>({x,y:297,done:false,i}));
 if(i===3)bags.forEach((b,j)=>{b.done=true;b.x=589+j*39;b.y=211});stage.textContent=['Подъём рассола','Варница','Амбар','Смена завершена'][s];
 guide.textContent=['Удерживайте кнопку или пробел, чтобы вытянуть ведро. Наберите три ведра.','Зажмите кнопку, чтобы разжечь огонь. Отпускайте её, когда стрелка у правого края зелёной зоны. Удерживайте жар в зоне 8 секунд суммарно.','Перетащите три мешка в тёмный проём амбара. Можно также нажать на мешок, а затем на дверь.','Вы подняли три ведра рассола, выпарили воду и убрали всю соль под крышу.'][s];
 act.textContent=['Поднимать ведро','Поддать жару','Взять мешок','Сыграть снова ↻'][s];
 if(i===2){guide.textContent=orderText()+' Тащите мышкой или нажмите на мешок и на дверь.';creak()}cv.style.touchAction=s===2?'none':'pan-y';update();
}
function update(){const next=[n+' / 3 ведра',Math.floor(dry/8*100)+'% выпарено',n+' / 3 мешка','Мастер-солевар'][s];if(tally.textContent!==next)tally.textContent=next}
function tick(dt){
 clock+=dt;ambience();aim=.5+.48*Math.sin(clock*(s===0?2.45:2.9));
 if(wait>0){wait-=dt;if(wait<=0){wait=0;if(s===1&&harvest&&scoops<3){guide.textContent='Дождитесь следующего прохода лопатки через зелёную зону.'}else if(s===0&&n<3){y=0;splash(.55);guide.textContent='Ведро снова внизу. Удерживайте кнопку для подъёма.'}else if(s<2)walk.start(s+3);else enter(3)}return}
 if(ready||harvest)return;
 if(s===0){
 y=clamp(y+dt*(held?.56:-.19),0,1);
 if(y>=1){ready=true;held=false;splash(.65);act.textContent='Перелить в чан';guide.textContent='Отпустите кнопку. Когда белая метка окажется в зелёной зоне, нажмите «Перелить в чан».'}
 }else if(s===1){
 heat=clamp(heat+dt*(held?31:-15),5,100);
 if(heat>=42&&heat<=76)dry=Math.min(8,dry+dt);
 let hint=heat>76?'Слишком жарко! Отпустите кнопку, чтобы остудить чрен.':heat>=42?'Рассол кипит! Поддерживайте жар в зелёной зоне.':'Удерживайте кнопку или пробел, пока стрелка не дойдёт до зелёной зоны.';
 if(dry===8){harvest=true;held=false;act.textContent='Снять соль';hint='Отпустите кнопку. Соберите три порции соли, нажимая «Снять соль» в зелёной зоне.'}
 if(guide.textContent!==hint)guide.textContent=hint;
 }
 update()
}
function storeBag(b){
 if(!b||b.done||wait)return;
 if(b.i+1!==order[n]){b.x=100+b.i*138;b.y=297;drag=null;selected=-1;guide.textContent='Сначала нужен другой мешок. '+orderText();act.textContent='Взять мешок';creak(.35);return}
 creak();b.done=true;b.x=589+n*39;b.y=211;n++;selected=-1;drag=null;act.textContent='Взять мешок';guide.textContent=n<3?'Мешок под крышей! '+orderText():'Все мешки на месте!';if(n===3)wait=.8;update()
}
function choose(b){creak(.7);selected=b.i;act.textContent='Отнести в амбар';guide.textContent='Выбран № '+(b.i+1)+'. '+orderText()}
let pressedStage=-1,wasTask=false;act.onpointerdown=e=>{pressedStage=s;wasTask=ready||harvest;if(s<2&&!wasTask&&!wait){act.setPointerCapture(e.pointerId);held=true}};
function release(){held=false}
act.onpointerup=act.onpointercancel=act.onlostpointercapture=release;
window.addEventListener('blur',release);
act.onkeydown=e=>{if(s<2&&!ready&&!harvest&&!wait&&[' ','Enter'].includes(e.key)){e.preventDefault();held=true}};
act.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()};
act.onclick=e=>{if(wait||(e.detail>0&&pressedStage!==s))return;if(ready||harvest){if(!e.detail||wasTask)task();return}if(s===3)enter(0);else if(s===2){if(selected<0)choose(bags[order[n]-1]);else storeBag(bags[selected])}else act.focus({preventScroll:true})};
el('resetShift').onclick=()=>enter(0);
function pos(e){let r=cv.getBoundingClientRect();return [(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*380/r.height]}
const door=(x,y)=>x>550&&x<710&&y>78&&y<270;
cv.onpointerdown=e=>{if(s!==2||wait)return;let [x,y]=pos(e);
 if(door(x,y)&&selected>=0){storeBag(bags[selected]);return}
 let b=bags.find(b=>!b.done&&Math.abs(b.x-x)<61&&Math.abs(b.y-y)<77);if(!b)return;
 if(b.i+1!==order[n]){storeBag(b);return}choose(b);drag=b;tx=x;ty=y;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag){let [x,y]=pos(e);drag.x=clamp(x,36,760);drag.y=clamp(y,54,332)}};
cv.onpointerup=e=>{if(!drag)return;let [x,y]=pos(e);if(door(x,y))storeBag(drag);else{drag.x=100+drag.i*138;drag.y=297;if(Math.hypot(x-tx,y-ty)>25)guide.textContent='Мимо двери. Попробуйте ещё раз или нажмите на вход в амбар.';drag=null}};
cv.onpointercancel=()=>{if(drag){drag.x=100+drag.i*138;drag.y=297;drag=null}};
function rect(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function poly(col,...p){c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
function beam(x,y,X,Y,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
const dark='#412c22',wood='#925132',gold='#ffd581',milk='#fff4da',rust='#a74726';

const dir=new URL('.',document.currentScript.src);
const load=name=>{let img=new Image();img.src=new URL(name,dir);return img};
const yard=load('yard.png'),sack=load('sack.png'),boil=load('boil.jpg');
function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
function grad(x,w,colors){const a=c.createLinearGradient(x,0,x+w,0);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function glow(x,y,r,color){let a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,a)}
function dust(){
 for(let i=1;i<47;i++){let p=clock*.42+i*56;dot((i*129+clock*5)%800,80+Math.sin(p)*50+i*5,.45+i%3*.26,'rgba(255,230,164,'+(.24+.2*Math.cos(p))+')')}
}
function well(){
 const k=wait?clamp((1.35-wait)/1.35,0,1):0,up=wait?Math.min(1,wait/1.05):y;
 let x=342+Math.sin(clock*3.1)*(3+up*10),h=268-166*up;
 c.save();c.beginPath();c.rect(212,0,262,273);c.clip();
 oval(344,265,131,18,'#24312cb0');
 for(let i=0;i<4;i++){let p=(clock*.8+i/4)%1;c.beginPath();c.ellipse(340,263,p*103,p*14,0,0,Math.PI*2);c.strokeStyle='rgba(232,220,174,'+(.42*(1-p))+')';c.lineWidth=.9;c.stroke()}
 if(up>.15)for(let i=0;i<11;i++){let p=(clock*1.7+i*.17)%1;let yy=h+79+p*p*158;if(yy<266)oval(x+Math.sin(i*7)*42,yy,1,2.4,'#eedfc9bf')}
 const top=h-50;
 c.save();c.translate(x,top);c.rotate(Math.atan2(344-x,top+15))
 const length=Math.hypot(344-x,top+15)
 c.lineCap='round'
 beam(0,-length,0,-2,8,grad(-4,8,['#27190e','#917041','#cfaa73','#654526','#25180f']))
 for(let j=0;j<length;j+=4.3){
  beam(-3.1,-j-4,2.9,-j-1,2.6,'#51351e')
  beam(-2.8,-j-4.9,2.7,-j-2,1.8,'#be9254')
  beam(-2,-j-5.3,.9,-j-3.8,.8,'#ffe3a3')
  if(j%17<4)beam(2,-j-1,5,-j+1,.45,'#ebc994')
 }
 for(let j=0;j<4;j++)beam(-5,-6-j*2.7,5,-7-j*2.7,3,grad(-5,10,['#513119','#efca88','#805329']))
 c.beginPath();c.ellipse(0,-2,4,6,0,0,Math.PI*2);c.strokeStyle='#966536';c.lineWidth=3;c.stroke();c.restore()
 c.translate(x,h);c.rotate(Math.sin(clock*3.1)*.041);
 c.beginPath();c.arc(0,0,50,Math.PI,2*Math.PI);c.strokeStyle='#372f25';c.lineWidth=4;c.stroke();c.strokeStyle='#aca18b';c.lineWidth=1;c.stroke();
 let tone=grad(-53,106,['#422b18','#c79254','#966335','#684021','#382316','#281d17']);

 c.beginPath();c.moveTo(-53,0);c.lineTo(-45,80);c.quadraticCurveTo(0,102,45,80);c.lineTo(53,0);c.closePath();c.fillStyle=tone;c.fill();c.save();c.clip();
 for(let i=0;i<130;i++){let x=Math.sin(i*17)*53;beam(x,0,x*.83,90,i%3*.32+.25,i%2?'#fbd59622':'#26150733')}
 for(let i=-6;i<=6;i++){let x=53*Math.sin(i*.25);beam(x,0,x*.84,94,1.5,'#2d180caa');beam(x+1.4,0,x*.84+1,94,.8,'#e5b67880')}
 for(let v of [10,61]){for(let j=0;j<10;j++){c.beginPath();c.ellipse(0,v+j,54,13,0,0,Math.PI);c.strokeStyle=j===0?'#d7c6a9':j===9?'#100c09':grad(-51,102,['#261e16','#887964','#544e40','#29241f','#181713']);c.lineWidth=1.4;c.stroke()}dot(-17,v+17,2,'#b6a48b')}
 c.restore();oval(0,0,54,14,'#dbc191');oval(0,0,50,12,'#302419');oval(0,2,47,9,'#4e6258');oval(-7,1,32,1,'#e3dbb3aa');oval(10,6,19,1,'#fff7de99');c.restore();dust()
}
function pan(){
 c.drawImage(boil,0,420,1600,760,0,0,800,380);
 let a=heat/100,fl=.8+.13*Math.cos(clock*21)+.07*Math.sin(clock*13);
 c.save();c.globalCompositeOperation='screen';glow(378,309,80+95*a,'rgba(255,86,8,'+fl*a+')');
 for(let i=0;i<40;i++){let p=(clock*(.28+i%4*.11)+i*.237)%1;
 let x=140+(i*113)%458+Math.sin(p*7+i)*27;
 glow(x,220-p*241,(30+p*54),'rgba(214,221,218,'+(.15*a*(1-p)*(.95-dry*.09))+')')}
 for(let i=0;i<24;i++){let p=(clock*(1+i%3*.12)+i*.142)%1;
 glow(340+i*3+Math.sin(i+p*5)*17,317-p*63*a,3,'rgba(255,156,62,'+(1-p)*a+')')}
 c.restore();
 for(let i=0;i<dry*93*(1-scoops/3);i++)oval(119+(i*43.37)%479,216-(i*7.9)%13,.6+i%3*.45,.68,'#f9f3ddac');
 rect(172,16,456,42,'#1c130fd9',21);rect(191,33,418,8,'#be885c',4);rect(366,33,143,8,'#a5cb85');rect(509,33,100,8,'#cb5027',4);dot(191+4.18*heat,37,9,'#fff5df');
}

function barn(){
 if(selected>=0){c.save();c.shadowColor=gold;c.shadowBlur=15;c.strokeStyle='#ffda99aa';c.lineWidth=2;c.strokeRect(573,92,111,143);c.restore()}
 for(let b of [...bags].sort((a,b)=>Number(a===drag)-Number(b===drag))){
 let moving=drag===b,choose=selected===b.i,size=b.done?45:choose?135:122;
 let x=b.x,h=b.y+(b.done?16:51)-(choose?13:0);
 c.save();c.translate(x,h);
 if(!moving){for(let j=0;j<10;j++)oval(size*.14,j*.5,size*(.46+j*.023),size*(.04+j*.01),'#210e0470'.slice(0,7)+'18')}
 if(choose){c.shadowColor='#ffde82';c.shadowBlur=18}
 c.drawImage(sack,-size/2,-size,size,size);
 if(!b.done){dot(0,-45,20,'#482a1bdc');c.fillStyle=milk;c.font='bold 25px Georgia';c.textAlign='center';c.fillText(String(b.i+1),0,-37)}c.restore();
 }
 dust();
 if(s===3){rect(0,0,800,380,'#24190da8');c.textAlign='center';c.fillStyle=milk;c.font='italic 52px Georgia';c.fillText('Мастер-солевар',400,196);c.font='19px Georgia';c.fillStyle=gold;c.fillText('ВАРНИЦЫ     /     ТОТЬМА',400,126);c.fillText('Вся соль под крышей',400,242)}
}
function draw(){
 if(![yard,sack,boil].every(im=>im.naturalWidth)){rect(0,0,800,380,dark);c.fillStyle=milk;c.font='24px Georgia';c.fillText('Варницы…',320,192);return}
 if(s===1)pan();else{c.drawImage(yard,0,s===0?0:628,1254,625,0,0,800,380);if(s===0)well();else barn()}if((ready||harvest)&&!wait)marker()
}
function frame(t){let dt=Math.min(.06,(t-prev)/1000);prev=t;if(!el('game').hidden&&(walk.active||cv.getBoundingClientRect().bottom>0&&cv.getBoundingClientRect().top<innerHeight)&&!document.hidden){if(walk.active)walk.run(dt);else{tick(dt);draw()}}requestAnimationFrame(frame)}
function courtyard(){
const game=el('game'),root=document.createElement('div')
root.className='walkView';root.tabIndex=0
root.innerHTML='<canvas aria-label="Двор Варниц"></canvas><div class="trailHud"><b></b><small></small></div><div class="compass" aria-hidden="true">▲</div><div class="walkPad">'+['Влево','Вперёд','Назад','Вправо'].map((t,i)=>'<button type="button" aria-label="'+t+'"><span style="transform:rotate('+[-90,0,180,90][i]+'deg)">▲</span></button>').join('')+'</div>'
cv.before(root)
let screen=root.querySelector('canvas'),info=root.querySelector('b'),sub=root.querySelector('small'),needle=root.querySelector('.compass'),keys=new Set()
const points=[[-4,7,'Первое полено'],[3,4,'Второе полено'],[-5,0,'Колодец'],[5,-5,'Варница'],[-5,-12,'Амбар']]
let x=0,z=12,yaw=0,index=0,steps=0,t=0,near=false,view,active=false,lastStep=0,loaded=false
const url=new URL('.',document.currentScript.src)
const within=()=>!game.hidden&&root.getBoundingClientRect().top<innerHeight&&root.getBoundingClientRect().bottom>0
const hit=(X,Z)=>X< -10||X>10||Z>14||Z< -14||Math.abs(X+5)<1.22&&Math.abs(Z+1.6)<1.2||Math.abs(X-5)<3.35&&Z< -6.5&&Z> -12.8||Math.abs(X+5)<3.35&&Z< -13.1
let delivered=0,carrying=false
const target=()=>index===4&&!carrying?3:index
function start(k=0){
 delivered=0;carrying=false
 index=k;near=false;active=true;held=false;wait=0;ready=harvest=false;drag=null;keys.clear();setAward(false)
 if(!k){x=0;z=12;yaw=0;steps=0}
 cv.hidden=true;root.hidden=false;act.disabled=true;game.classList.add('walking')
 stage.textContent=['Дрова для печи','Дрова для печи','За рассолом','С полным ведром','Доставка соли'][k]
 guide.textContent=['Соберите два полена. Идите к золотому свету клавишами WASD, стрелками или кнопками на экране.','Ещё одно полено лежит справа от тропы.','Теперь подойдите к колодцу. У него нужно поднять три ведра.','Донесите рассол к двери варницы. На мокрой земле шаг замедлится.','Возьмите мешок у варницы и отнесите к амбару. Двигайтесь по указателю, для действия нажмите E или кнопку.'][k]
 if(k===4)act.textContent='Подойдите к варнице'
 if(loaded)root.focus({preventScroll:true})
}
function doAction(){
 if(!active||!near)return
 arm();creak(.55)
 if(index<2){start(index+1);return}
 if(index===4){
  const [a,b]=points[target()]
  if(Math.hypot(a-x,b-z)>=1.6)return
  if(carrying)delivered++
  carrying=!carrying;near=false;act.disabled=true
  if(delivered<3){
   guide.textContent=carrying?'Мешок на спине. Обойдите угол варницы слева и отнесите соль к светящейся метке у амбара.':'Вернитесь к варнице за '+(delivered===1?'вторым':'последним')+' мешком.'
   root.focus({preventScroll:true});return
  }
 }
 active=false;keys.clear();root.hidden=true;cv.hidden=false;game.classList.remove('walking')
 act.disabled=false;enter(index===4?3:index-2);act.focus({preventScroll:true})
}
const original=act.onclick
act.onclick=e=>{if(active)doAction();else if(s===3)start();else original(e)}
act.addEventListener('pointerdown',e=>{if(active)e.stopImmediatePropagation()},true)
el('resetShift').onclick=()=>start()
let heldKey=false
const codes=['KeyA','KeyW','KeyS','KeyD','ArrowLeft','ArrowUp','ArrowDown','ArrowRight']
window.addEventListener('keydown',e=>{
 if(!e.target.matches||game.hidden||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select')||document.querySelector('dialog[open]'))return
 if(active&&within()&&codes.includes(e.code)){e.preventDefault();keys.add(codes.indexOf(e.code)%4);return}
 if(!['Space','KeyE'].includes(e.code))return
 if(active?!within():cv.getBoundingClientRect().bottom<0||cv.getBoundingClientRect().top>innerHeight)return
 if(e.target.closest('button')&&e.target!==act&&e.code==='Space')return
 e.preventDefault();e.stopImmediatePropagation();if(e.repeat||heldKey)return
 heldKey=true;arm()
 if(active)doAction()
 else if(!wait){if(ready||harvest)task();else if(s<2)held=true;else act.click()}
},true)
window.addEventListener('keyup',e=>{keys.delete(codes.indexOf(e.code)%4);if(['Space','KeyE'].includes(e.code)){heldKey=false;held=false}})
window.addEventListener('blur',()=>{keys.clear();heldKey=false})
root.querySelectorAll('button').forEach((b,i)=>{
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(i)}
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(i)
})
function overhead(){const hills=load('museum-7.jpg');
 const g=screen.getContext('2d');screen.width=940;screen.height=620
 return ()=>{
 g.fillStyle='#425833';g.fillRect(0,0,940,620);if(hills.naturalWidth){g.globalAlpha=.35;g.drawImage(hills,0,0,940,620);g.globalAlpha=1}
 g.save();g.translate(470,330);g.scale(19,19)
 g.fillStyle='#a4885b';g.lineWidth=2;g.strokeStyle='#94774d';g.beginPath();g.moveTo(0,12);points.forEach(p=>g.lineTo(p[0],p[1]));g.stroke()
 for(let j=0;j<points.length;j++){let [a,b,name]=points[j];if(j<2&&j<index)continue
 g.fillStyle=j===target()?'#ffcd76':'#261910';g.fillRect(a-.65,b-.6,1.3,1.2)
 g.font='1px Georgia';g.fillStyle='white';g.fillText(name,a+1,b+.25)}
 if(index===4){
 g.fillStyle='#edbf80'
 for(let i=0;i<3;i++){
 const [u,v]=i<delivered?[-7+i*.8,-11]:i===delivered&&carrying?[x+.42,z-.35]:[5+i*.8,-4]
 g.beginPath();g.ellipse(u,v,.35,.48,0,0,7);g.fill();g.strokeStyle='#55351c';g.lineWidth=.07;g.stroke()
 }
 }
 g.beginPath();g.arc(x,z,.56,0,7);g.fillStyle='#fff7e2';g.fill();g.restore()
 }
}
function build(T){
 const renderer=new T.WebGLRenderer({canvas:screen,antialias:true,alpha:false})
 renderer.setPixelRatio(1);renderer.outputEncoding=T.sRGBEncoding
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.08,108)
 scene.background=new T.Color(0xfce6be);scene.fog=new T.FogExp2(0xefd6ad,.012)
 const ridge=new T.TextureLoader().load(new URL('museum-7.jpg',dir).href)
 ridge.encoding=T.sRGBEncoding
 const vista=new T.Mesh(new T.PlaneGeometry(126,70.875),new T.MeshBasicMaterial({map:ridge,fog:false}))
 vista.position.set(0,16.3,-38);scene.add(vista)
 const river=new T.Mesh(new T.PlaneGeometry(130,20),new T.MeshBasicMaterial({color:0x9faf98}))
 river.rotation.x=-Math.PI/2;river.position.set(0,-.08,-33);scene.add(river)
 scene.add(new T.HemisphereLight(0xfff6ea,0x715638,.74))
 const sun=new T.DirectionalLight(0xffebcc,1.12);sun.position.set(-14,18,-7);scene.add(sun)
 const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,16,12),trunk=new T.CylinderGeometry(1,1,1,12),taper=new T.CylinderGeometry(.76,1,1,16),mats={}
 function mat(col){if(typeof col==='object')return col;return mats[col]||(mats[col]=new T.MeshStandardMaterial({color:col,roughness:.93}))}
 function mesh(parent,geo,col,X,Y,Z,a,b,d){const m=new T.Mesh(geo,mat(col));m.position.set(X,Y,Z);m.scale.set(a,b,d);if(!m.material.transparent){m.castShadow=true;m.receiveShadow=true}parent.add(m);return m}
 const box=(...v)=>mesh(v.shift(),cube,...v),ball=(...v)=>mesh(v.shift(),round,...v),pole=(p,X,Y,Z,r,h,c)=>mesh(p,trunk,c,X,Y,Z,r,h,r)
 function group(p,X,Y,Z){let a=new T.Group();a.position.set(X,Y,Z);p.add(a);return a}
 function texture(bg,wood=false){
 const a=document.createElement('canvas');a.width=a.height=512;let g=a.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,512)
 for(let i=0;i<32000;i++){g.fillStyle=Math.random()<.5?'#150d0670':'#ffe19b55';g.fillRect(Math.random()*512,Math.random()*512,wood?Math.random()*85:Math.random()*6,wood?.8:Math.random()*5)}
 const tex=new T.CanvasTexture(a);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.encoding=T.sRGBEncoding;tex.repeat.set(wood?1:16,wood?1:16)
 return new T.MeshStandardMaterial({map:tex,roughness:.98})
 }
 const timber=texture('#835432',true),boards=texture('#795139',true),soil=texture('#76663d'),sand=texture('#b19869')
 box(scene,soil,0,-.16,-5,90,.3,85)
 const earth=document.createElement('canvas');earth.width=earth.height=1536
 const paint=earth.getContext('2d')
 paint.fillStyle='#4e6438';paint.fillRect(0,0,1536,1536)
 for(let j=0;j<8000;j++){paint.fillStyle=Math.random()<.5?'#38261b18':'#a8be6730';paint.beginPath();paint.arc(Math.random()*1536,Math.random()*1536,Math.random()*48,0,Math.PI*2);paint.fill()}
 let prev=[0,14]
 for(const p of points){
 for(let j=0;j<3700;j++){
 let q=Math.random(),u=prev[0]+(p[0]-prev[0])*q,v=prev[1]+(p[1]-prev[1])*q
 let angle=Math.random()*6.28,dist=Math.random()*1.41
 paint.fillStyle=['#a7825344','#d4ad7633','#e5c69255','#60442233'][j%4]
 paint.beginPath();paint.arc(768+(u+dist*Math.cos(angle))*32,768+(v+dist*Math.sin(angle))*32,2+Math.random()*9,0,6.29);paint.fill()
 }
 prev=p
 }
 const pixels=paint.getImageData(0,0,1536,1536),raw=pixels.data
 for(let j=0;j<raw.length;j+=4){let v=Math.random()*38-19;raw[j]+=v;raw[j+1]+=v;raw[j+2]+=v}
 paint.putImageData(pixels,0,0)
 const skin=new T.CanvasTexture(earth);skin.encoding=T.sRGBEncoding
 const meadow=new T.Mesh(new T.PlaneGeometry(48,48),new T.MeshStandardMaterial({map:skin}));meadow.rotation.x=-Math.PI/2;meadow.receiveShadow=true;scene.add(meadow)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:70});sun.shadow.normalBias=.033

 const pools=[[-.5,2],[0,-2.5],[0,-9]]
 pools.forEach(([a,b])=>ball(scene,0x6d6955,a,.005,b,1.85,.04,1.22))
 function shadow(p,X,Z,w,h){
 const shape=new T.MeshBasicMaterial({color:0x1e0f05,transparent:true,opacity:.32,depthWrite:false})
 ball(p,shape,X,.034,Z,w,.014,h)}
 const lamps=new T.MeshBasicMaterial({color:0xffbd62})
 function cabin(X,Z){
 const h=group(scene,X,0,Z)
 shadow(h,.5,1.35,4,3.8)
 box(h,boards,0,1.6,0,6,3.2,5)
 for(let j=0;j<15;j++){
 let a=pole(h,0,.15+j*.218,2.52,.128,6.45,j%3?timber:boards);a.rotation.z=Math.PI/2
 }
 for(let d of [-1,1]){
 const roof=box(h,boards,d*1.72,4.1,0,4.25,.18,6.4);roof.rotation.z=-d*.56
 for(let j=0;j<11;j++)box(h,timber,0,3.2+j*.18,2.5,6-j*.54,.17,.22)
 box(h,timber,d*.89,1.2,2.7,.18,2.5,.18)
 box(h,0x39251a,d*2,1.68,2.66,1.04,1.05,.14)
 for(let k=0;k<4;k++)box(h,lamps,d*2+(k%2-.5)*.4,1.68+(Math.floor(k/2)-.5)*.42,2.75,.34,.36,.05)
 }
 box(h,0x281910,0,1.16,2.68,1.65,2.32,.1)
 for(let i=0;i<7;i++)box(h,boards,0,.1,2.85+i*.24,2.55,.18,.228)
 box(h,0x553928,1.35,4.72,-1,.58,2,.6)
 }
 cabin(5,-9.6);cabin(-5,-16.3);cabin(-15,-24);cabin(14,-27)
 const well=group(scene,-5,0,-1.6);shadow(well,.3,.2,1.65,1.4)
 for(let i=0;i<24;i++){let b=i*Math.PI/12;box(well,timber,Math.sin(b),.56,Math.cos(b),.25,1.12,.15).rotation.y=b}
 for(let i of [.22,.92])pole(well,0,i,0,1.09,.075,0x39261e)
 pole(well,0,.81,0,.96,.04,0x30271c);pole(well,-1.9,1.9,0,.14,3.8,timber)
 // Split bark and end grain are mapped separately on the crane and firewood.
 function grain(end){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512
  const g=canvas.getContext('2d')
  g.fillStyle=end?'#dca76e':'#65412c';g.fillRect(0,0,512,512)
  if(end){
   for(let r=5;r<282;r+=4+Math.random()*6){
    g.beginPath()
    for(let i=0;i<=120;i++){let a=i*Math.PI/60,d=r+2*Math.sin(5*a+r*.03)+Math.sin(a*13)
     g.lineTo(239+Math.cos(a)*d,265+Math.sin(a)*d*.98)}
    g.strokeStyle=r>226?'#49321e':'#83421b88';g.lineWidth=r>226?9:1.6;g.stroke()
   }
   for(const a of [.4,2.1,4.6]){g.beginPath();g.moveTo(256+245*Math.cos(a),256+245*Math.sin(a));g.lineTo(256+115*Math.cos(a+.06),256+115*Math.sin(a+.06));g.strokeStyle='#452517';g.lineWidth=4;g.stroke()}
  }else{
   for(let i=0;i<1900;i++){
    const u=Math.random()*512,v=Math.random()*615-103
    g.beginPath();g.moveTo(u,v);g.bezierCurveTo(u+7,v+29,u-6,v+49,u+1,v+Math.random()*121)
    g.lineWidth=.6+Math.random()*5;g.strokeStyle=['#25140ca0','#a0764f87','#54341dbe','#d5aa733b'][i%4];g.stroke()
   }
  }
  const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding
  return new T.MeshStandardMaterial({map,roughness:.96,bumpMap:map,bumpScale:end?.006:.045})
 }
 const bark=grain(false),cut=grain(true)
 function log(parent,X,Y,Z,r,len,angle){
  const geo=new T.CylinderGeometry(r*.92,r,len,32,8)
  const pos=geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const u=pos.getX(i),v=pos.getZ(i),a=Math.atan2(u,v),h=pos.getY(i)/len
   const f=1+.036*Math.cos(7*a+h)+.023*Math.sin(11*a-2*h)+.015*Math.sin(a*15)
   pos.setX(i,u*f+r*.07*Math.cos(h*4));pos.setZ(i,v*f)
  }
  geo.computeVertexNormals()
  const m=mesh(parent,geo,[bark,cut,cut],X,Y,Z,1,1,1);m.rotation.z=angle;return m
 }
 log(well,-1.9,3.75,0,.115,6,-1.24)
 const anchor=3.75+1.9/Math.tan(1.24)
 for(let j=0;j<3;j++){
  const path=[]
  for(let i=0;i<=320;i++){let a=i*.49+j*2*Math.PI/3
   path.push(new T.Vector3(.024*Math.cos(a),1.01+(anchor-1.01)*i/320,.024*Math.sin(a)))}
  mesh(well,new T.TubeGeometry(new T.CatmullRomCurve3(path),320,.023,6,false),[0xad7946,0xcc9b5b,0x966434][j],0,0,0,1,1,1)
 }
 for(let j=-2;j<=2;j++)mesh(well,new T.TorusGeometry(.124,.023,8,28),0xba864b,j*.042,anchor+j*.014,0,1,1,1).rotation.y=Math.PI/2
 const logs=points.slice(0,2).map(([X,Z],i)=>{
  const m=group(scene,X,0,Z);m.rotation.y=i?.65:-.78;shadow(m,0,0,1,.6)
  for(let j=0;j<3;j++)log(m,j*.07,j===2?.445:.17,[ -.17,.17,0 ][j],.165,1.38+j*.12,Math.PI/2).rotation.y=j*.96
  return m
 })

 const leaves=new T.IcosahedronGeometry(1,1),rocks=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<52;i++){
 const X=i<32?(i%2?1:-1)*(12+Math.random()*10):Math.random()*52-26,Z=i<32?17-Math.random()*42:-23-Math.random()*13,H=3+Math.random()*7
 pole(scene,X,H*.34,Z,.16,H*.68,0x493122)
 for(let j=0;j<4;j++)mesh(scene,leaves,[0x48532a,0x777239,0x57582a,0x968142][i%4],X+Math.cos(j*2)*.85,H*.7+j*.55,Z+Math.sin(j*2)*.85,1.65,2.1,1.55)
 }
 for(let j=0;j<90;j++){const X=Math.random()*22-11,Z=Math.random()*33-17;mesh(scene,rocks,0x746047,X,0,Z,.12,.08,.15)}
 const verts=[],colors=[]
 for(let j=0;j<8500;j++){
 const X=Math.random()*28-14,Z=Math.random()*35-18
 if(points.some(([a,b],k)=>{let [u,v]=k?points[k-1]:[0,13],q=clamp(((X-u)*(a-u)+(Z-v)*(b-v))/((a-u)**2+(b-v)**2),0,1);return Math.hypot(X-u-(a-u)*q,Z-v-(b-v)*q)<1.15}))continue
 let h=.05+Math.random()*.21
 verts.push(X,0,Z,X+.07,0,Z,X+.16,h,Z+.09);colors.push(.08,.07,.02,.08,.07,.02,.34,.32,.08)
 }
 const gr=new T.BufferGeometry();gr.setAttribute('position',new T.Float32BufferAttribute(verts,3));gr.setAttribute('color',new T.Float32BufferAttribute(colors,3));scene.add(new T.Mesh(gr,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
 const grassSky=[]
 for(let j=0;j<20;j++){
 const leaf=mesh(scene,rocks,j%2?0xa46227:0xc4913b,0,0,0,.063,.012,.029)
 leaf.castShadow=false;grassSky.push(leaf)
 }
 for(let d of [-1,1]){
 for(let j=0;j<10;j++){let Z=13-j*2.7
 pole(scene,10.6*d,.59,Z,.099,1.22,timber)
 if(j<9)for(let y of [.48,.93])box(scene,boards,10.6*d,y,Z-1.35,.1,.13,2.77)
 }}
 const avatar=group(scene,0,0,0),body=group(avatar,0,0,0),legs=[],arms=[]
 shadow(avatar,.1,.18,.52,.52)
 mesh(body,taper,0xb79a6f,0,1.12,0,.315,.68,.22)
 ball(body,0xb79a6f,0,1.39,0,.35,.17,.216)
 mesh(body,trunk,0x592e20,0,1.06,0,.31,.095,.23)
 ball(body,0xc38963,0,1.71,0,.174,.216,.175)
 ball(body,0x4c3021,0,1.76,.051,.19,.207,.175)
 pole(body,0,1.86,0,.237,.075,0x623426);ball(body,0x803e29,0,1.9,0,.207,.115,.203)
 for(const d of [-1,1]){
 let l=group(body,d*.14,.89,0);legs.push(l)
 mesh(l,taper,0x594638,0,-.22,0,.122,.43,.128);pole(l,0,-.59,0,.105,.39,0x37231a);ball(l,0x302017,0,-.79,-.062,.113,.11,.203)
 let a=group(body,d*.33,1.4,0);arms.push(a);a.rotation.z=d*.135
 ball(a,0xbba17a,0,-.23,0,.104,.34,.12);ball(a,0xbc825d,0,-.59,0,.075,.123,.085)
 }
 for(let j=0;j<7;j++){
 const b=(j-3)*.21
 ball(body,0x563325,Math.sin(b)*.18,1.67,.156*Math.cos(b),.045,.085,.044)
}
mesh(body,trunk,0x743c26,0,1.53,0,.187,.055,.17)
mesh(body,trunk,0x8e4828,0,.839,0,.31,.043,.226)
mesh(body,trunk,0x855234,0,1.087,0,.323,.026,.238)
for(let d of [-1,1]){
 const arm=arms[d>0?1:0],leg=legs[d>0?1:0]
 pole(arm,0,-.466,0,.098,.045,0x8e4625)
 pole(leg,0,-.474,0,.116,.067,0x502f1c)
}
const strap=box(body,0x563220,0,1.25,.214,.075,.68,.045);strap.rotation.z=.73
 const bag=box(body,0x7d4927,-.225,1.025,.203,.22,.21,.115)
 box(body,0x42281b,-.225,1.07,.27,.22,.025,.02)
 ball(body,0xd4a15b,-.225,1.049,.28,.018,.018,.01)
 const bucket=group(arms[1],0,-.84,0);mesh(bucket,taper,timber,0,0,0,.205,.37,.205)
 for(let d of [-1,1])pole(bucket,0,d*.12,0,.207,.032,0x302117)
 const sack=group(body,0,1.26,.31);ball(sack,0xb89864,0,0,0,.31,.36,.235);pole(sack,0,.37,0,.087,.13,0x886332)
 const stock=Array.from({length:3},(_,i)=>{
 const parcel=group(scene,0,0,0)
 ball(parcel,0xb89864,0,.35,0,.32,.36,.25)
 pole(parcel,0,.725,0,.087,.13,0x886332)
 return parcel
 })
 const beacon=group(scene,0,0,0),ring=new T.Mesh(new T.RingGeometry(1.23,1.31,50),new T.MeshBasicMaterial({color:0xffdd89,side:T.DoubleSide}));ring.rotation.x=-1.57;ring.position.y=.075;beacon.add(ring)
 const gem=mesh(beacon,new T.OctahedronGeometry(1),lamps,0,1,0,.18,.33,.18)
 const smoke=[]
 for(let j=0;j<9;j++)smoke.push(ball(scene,new T.MeshBasicMaterial({color:0xf9ead9,transparent:true,depthWrite:false}),0,0,0,1,1,1))
 scene.add(new T.AmbientLight(0xffeddb,.11));let lastDraw=-1;let size=''
 return (moving)=>{
 if(!moving&&t-lastDraw<.065)return;lastDraw=t;const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return
 if(size!==w+'x'+h){size=w+'x'+h;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(Math.min(w,1200),Math.round(Math.min(w,1200)*h/w),false)}
 avatar.position.set(x,0,z);avatar.rotation.y=yaw;body.position.y=Math.abs(Math.sin(steps))*.035
 legs.forEach((l,i)=>{l.rotation.x=(i?1:-1)*Math.sin(steps)*.53*(moving?1:0);arms[i].rotation.x=index===3&&i?0:-l.rotation.x*.66})
 bucket.visible=index===3;sack.visible=index===4&&carrying
 stock.forEach((p,i)=>{
  p.visible=index===4&&!(i===delivered&&carrying)
  if(i<delivered)p.position.set(-6.9+i*.69,0,-12.55)
  else p.position.set(5.65+i*.69,0,-5.55)
 })
 logs.forEach((l,i)=>l.visible=i>=index)
 beacon.position.set(points[target()][0],0,points[target()][1]);gem.rotation.y=t*2;gem.position.y=1.38+Math.sin(t*3)*.16
 grassSky.forEach((leaf,j)=>{let f=(j*.618+t*.12)%1;leaf.position.set(Math.sin(8*j)*9+2*f,5*(1-f),Math.cos(3*j)*14+Math.sin(7*f));leaf.rotation.set(t+j,2*t,j+5*f)})
 smoke.forEach((a,i)=>{let f=(i/9+t*.15)%1;a.position.set(6.35+f*f*3,5.75+f*5,-10.6);a.scale.setScalar(.27+f*.79);a.material.opacity=.23*(1-f)})
 camera.position.set(x*.78,3.55,z+5.8);camera.lookAt(x*.84,1.37,z-1.6)
 renderer.render(scene,camera)
 }
}
function run(dt){
 if(!active||!within()||document.hidden)return
 if(!loaded){
 loaded=true
 try{view=window.THREE?build(window.THREE):overhead()}catch(e){console.warn(e);screen.replaceWith(screen.cloneNode());screen=root.querySelector('canvas');view=overhead()}
 }
 t+=dt

 const [a,b,label]=points[target()],dx=Number(keys.has(3))-Number(keys.has(0)),dz=Number(keys.has(2))-Number(keys.has(1)),len=Math.hypot(dx,dz)
 const wet=[[-.5,2],[0,-2.5],[0,-9]].some(([u,v])=>Math.hypot((x-u)/1.85,(z-v)/1.22)<1)
 const speed=(wet?1.6:index===3||carrying?3.2:4.7)*dt/(len||1)
 if(len){yaw=Math.atan2(-dx,-dz);const X=x+dx*speed,Z=z+dz*speed
 if(!hit(X,z))x=X;if(!hit(x,Z))z=Z
 steps+=speed*len*2.9
 if(t-lastStep>.36){lastStep=t;if(wet)splash(.12);else voice('noise',200,75,.09,.04)}
 }
 const distance=Math.hypot(a-x,b-z);near=distance<1.6
 const caption=near?['Взять полено','Взять полено','Поднять рассол','Развести огонь',carrying?'Сдать мешок':'Взять мешок'][index]:'Подойдите ближе'
 if(act.textContent!==caption)act.textContent=caption
 act.disabled=!near
 info.textContent=label;sub.textContent=near?'Нажмите E или кнопку действия':Math.ceil(distance)+' м · '+(wet?'мокрая земля':'идите по указателю')
 needle.style.transform='rotate('+Math.atan2(a-x,z-b)+'rad)'
 tally.textContent=index===4?'В амбаре: '+delivered+' / 3':index<2?'Дрова '+index+' / 2':['Дрова собраны','Рассол','Соль'][index-2]
 view(len>0)
}
start();return {run,get active(){return active},start}
}

enter(0);const walk=courtyard();requestAnimationFrame(frame)
})();