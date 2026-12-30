/* Everything that changes with a new version stands here. url: where the zips are. */
const VERSION='0.22',FILES={win:{name:'Windows',size:'205 MB',url:'https://github.com/manhuntmania/manhuntmania.github.io/releases/download/v0.22/ManhuntManiaPlaytest-V.1-Windows.zip'},mac:{name:'Mac',size:'215 MB',url:'https://github.com/manhuntmania/manhuntmania.github.io/releases/download/v0.22/ManhuntManiaPlaytest-V.1-Mac.zip'}};
const STEPS={win:[['Unzip it','Right-click the file and choose Extract All. Keep everything in that folder together.'],['Open Manhunt Mania','If Windows says it protected your PC, click More info, then Run anyway.'],['Allow it online','If a firewall window comes up, click Allow, or your friends can\'t reach you.'],['Get together','One person clicks Host and reads out the code. Everyone else clicks Join and types it in.']],
 mac:[['Unzip it','Double-click the file in your Downloads folder.'],['Open Manhunt Mania','Right-click the app, choose Open, then Open again.'],['If there is no Open button','Go to System Settings, Privacy & Security, and choose Open Anyway.'],['Get together','One person clicks Host and reads out the code. Everyone else clicks Join and types it in.']]};
const MAPS={maple:'Powder Road',pine:'Pine Hollow',sunset:'Sunset Court',asylum:'Springfield Asylum',school:'School After Dark',market:'Supermarket',carnival:'Carnival',airport:'Airport',convention:'Convention Center',cruise:'Cruise Ship',nightmarket:'Night Market',mall:'Shopping Mall'};
const $=q=>document.querySelector(q),$$=q=>document.querySelectorAll(q);
let os=/Mac/.test(navigator.platform||navigator.userAgent)&&!navigator.maxTouchPoints?'mac':'win';const phone=/Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);
function show(){const f=FILES[os],o=FILES[os==='win'?'mac':'win'];$('#mainWord').textContent='Download for '+f.name;$('#size').textContent=f.size;$('#swap').textContent=`Get the ${o.name} version instead`;$('#main').href=f.url||'#start';
 $('#steps').innerHTML=STEPS[os].map(([b,p])=>`<li><b>${b}</b><p>${p}</p></li>`).join('');$$('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.os===os))}
const say=t=>{const n=$('#note');n.textContent=t;n.hidden=!t};
$('#ver').textContent=VERSION;$$('.v').forEach(e=>e.textContent=VERSION);$('#swap').onclick=()=>{os=os==='win'?'mac':'win';say('');show()};$('.pick').onclick=e=>{if(e.target.dataset.os){os=e.target.dataset.os;show()}};
$('#main').onclick=e=>{const f=FILES[os];say(`Your download is starting. When it's done, follow the steps below.`);setTimeout(()=>$('#start').scrollIntoView(),600)};
if(phone)say('You need a computer to play. Open this page on your Windows PC or Mac.');
$('#maps').innerHTML=Object.entries(MAPS).map(([k,n])=>`<li><img src="img/map_${k}.webp" alt="" width="720" height="405" loading="lazy"><span>${n}</span></li>`).join('');show();
/* the kids: they duck when the pointer (or a finger) comes near, and look again when it is gone */
const KIDS=[[57,654,283,216],[425,660,237,210],[771,680,233,190],[1103,678,255,192],[1442,660,264,210],[1794,664,252,206],[2129,668,272,202],[2485,674,247,196],[2828,651,247,219],[3165,677,261,193],[3520,676,240,174]],DOWN=160,W=3840,TOP=650,H=590,scene=$('#scene');
const kids=KIDS.map(([x,y,w,h],i)=>{const m=new Image();m.src=`img/kid${i}.webp?3`;m.alt='';m.className='kid';m.style.cssText=`left:${x/W*100}%;top:${(y-TOP)/H*100}%;width:${w/W*100}%;--down:${DOWN/h*100}%`;scene.append(m);return{m,x:(x+w/2)/W,y:(y+75-TOP)/H,t:0}});
{const m=new Image();m.src='img/hedge.webp?3';m.alt='';m.className='hedge';scene.append(m)}
const scare=(px,py)=>{const r=scene.getBoundingClientRect(),near=r.width*.045+34;kids.forEach((k,i)=>{if(Math.hypot(px-r.left-k.x*r.width,(py-r.top-k.y*r.height)*.8)<near){k.m.classList.add('down');clearTimeout(k.t);k.t=setTimeout(()=>k.m.classList.remove('down'),900+i%4*230)}})};
addEventListener('pointermove',e=>scare(e.clientX,e.clientY),{passive:true});addEventListener('pointerdown',e=>scare(e.clientX,e.clientY),{passive:true});

/* the flashlight: follows the mouse with a little weight, like on the game's homepage. It starts on the title */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const hero=$('.hero'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,set=(k,v)=>hero.style.setProperty(k,v+'px');hero.insertAdjacentHTML('beforeend','<div class="dark"></div><div class="beam"></div>');
 let goal,at,busy=false;const home=()=>{const t=$('h1').getBoundingClientRect(),h=hero.getBoundingClientRect();return[t.left-h.left+Math.min(t.width,hero.offsetWidth*.5)*.36,t.top-h.top+t.height*.5]};
 const size=()=>{const w=hero.offsetWidth,h=hero.offsetHeight,sw=w*1.52,s=Math.max(sw/2560,h/1240);set('--mx',(sw-2560*s)/2+1280*s);set('--my',(h-1240*s)*.12+400*s);set('--mr',300*s);set('--r',Math.max(230,Math.min(w*.21,360)))};
 const step=()=>{const k=still?1:.2;at=at.map((v,i)=>v+(goal[i]-v)*k);set('--x',at[0]);set('--y',at[1]);busy=Math.hypot(goal[0]-at[0],goal[1]-at[1])>.4;if(busy)requestAnimationFrame(step)},go=g=>{goal=g;if(!busy){busy=true;requestAnimationFrame(step)}};
 size();at=goal=home();go(goal);hero.classList.add('lit');addEventListener('resize',()=>{size();go(home())});
 addEventListener('pointermove',e=>{const h=hero.getBoundingClientRect();if(e.clientY<h.bottom+60)go([e.clientX-h.left,e.clientY-h.top])},{passive:true});document.documentElement.addEventListener('pointerleave',()=>go(home()))}
