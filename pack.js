import {ticket,boxName,bonus,describe,cash,valueOfBox} from './core.js?v=261229b'
import {sku,order,products,grades,colors,collect,name,cost,unit,combo} from "./core.js?v=261229b"
import {skinFor} from "./skin.js?v=261229b"
import {card,inspect} from "./flash.js?v=261229b"
if(!order||!products.includes(sku))location.replace("./#draw")
const aColor="#fc467e",bgColor="#422361"
const $=x=>document.getElementById(x),c=foil.getContext('2d'),f=sparks.getContext('2d'),{min,max,cos,sin,PI}=Math
await document.images[0].decode();const skin=skinFor(sku,document.images[0])
const p=skin.getContext('2d'),logo=document.images[0]
let idx=0,progress=0,target=0,velocity=0,last=0,active=null,state='ready',start=0,w,h,s,shake=0,particles=[],audio,noise,pool=[],mystery=false
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=x=>max(0,min(x,1))
function prepare(){try{if(audio){audio.resume();return}audio=new AudioContext();noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}catch{}}
function sound(freq,vol,len){if(!audio||!noise)return;let n=audio.createBufferSource(),b=audio.createBiquadFilter(),g=audio.createGain(),t=audio.currentTime;n.buffer=noise;b.type='bandpass';b.frequency.setValueAtTime(freq,t);b.frequency.exponentialRampToValueAtTime(freq*.28,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);n.connect(b);b.connect(g);g.connect(audio.destination);n.start();n.stop(t+len)}
function size(){let r=min(2,devicePixelRatio);w=arena.clientWidth;h=arena.clientHeight;s=min(w/925,h/1150);for(let [el,ctx,x,y] of [[foil,c,w,h],[sparks,f,innerWidth,innerHeight]]){el.width=x*r;el.height=y*r;ctx.setTransform(r,0,0,r,0,0)}}
function grad(ctx,x,y,X,Y,cols){let g=ctx.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function rip(){state='burst';start=performance.now();active=null;let a=aColor;document.body.style.setProperty('--b',bgColor);document.body.style.setProperty('--a',a)
 sound(4800,.44,.4);sound(490,.64,.7);particles=Array.from({length:94},(_,i)=>[Math.random()*PI*2,.25+Math.random(),[a,'#ffffff','#fcd594','#79fff4','#db94ff'][i%5]])
 tip.textContent='正在揭晓…'}
function pack(t,age){
 c.clearRect(0,0,w,h);let k=clamp(age/.57),x=progress*720
 c.save();c.translate(w/2,h/2+(reduced?0:sin(t*1.6)*4));c.scale(s,s);c.rotate((reduced?0:sin(t)*.026)+shake*.024);c.translate(-360,-500)
 c.save();c.translate(0,1100*k*k);c.globalAlpha=1-k*k
 c.beginPath();c.moveTo(0,120);for(let i=0;i<=96;i++)c.lineTo(i*7.5,120+(i*7.5<x?(i%2?5:-4):0));c.lineTo(720,1000);c.lineTo(0,1000);c.closePath();c.clip()
 c.drawImage(skin,0,0);c.globalCompositeOperation='screen';let xx=370+sin(t*.9)*500-x*.3
 c.fillStyle=grad(c,xx-230,0,xx+260,220,['#0000','#38e9ff20','#eeacff36','#fff8','#ffffb633','#0000']);c.fillRect(0,125,720,815)
 c.restore()
 if(progress<1)c.drawImage(skin,x,0,720-x,121,x,0,720-x,121)
 if(x>0){
 c.save();c.translate(-k*490,-k*730);c.globalAlpha=1-k;c.shadowColor='#fff';c.shadowBlur=8;c.fillStyle='white';c.fillRect(0,119,x,3);c.shadowBlur=0
 let stretch=min(1,progress*5),prev
 for(let j=0;j<=96;j++){let z=j/96,a=z*(2.85+shake*.33),px=x-x*z*.91,py=119-stretch*(95*sin(a)+z*66+sin(6*z+t*3)*10*z),q=119*cos(a),v=[px,py,px-24*sin(a),py-q]
 if(prev){c.fillStyle=cos(a)>0?'hsl(335 75% '+(33+17*sin(5*a))+'%)':'hsl(218 30% '+(70+25*sin(a*6))+'%)';c.beginPath();c.moveTo(prev[0]+1,prev[1]);c.lineTo(v[0],v[1]);c.lineTo(v[2],v[3]);c.lineTo(prev[2]+1,prev[3]);c.fill()}prev=v}
 if(velocity>.06){c.fillStyle='#fff';for(let i=0;i<15;i++)c.fillRect(x-65*Math.random(),120-60*Math.random(),4,5)}
 c.restore()}
 c.restore()}
function flash(q){
 f.clearRect(0,0,innerWidth,innerHeight);let x=innerWidth/2,y=innerHeight*.32,R=min(innerWidth,innerHeight),a=aColor
 f.save();f.translate(x,y);f.globalAlpha=1-clamp(q/.85);let g=f.createRadialGradient(0,0,0,0,0,R*(.35+q));g.addColorStop(0,'white');g.addColorStop(.45,a);g.addColorStop(1,a+'00');f.fillStyle=g;f.fillRect(-innerWidth,-innerHeight,2*innerWidth,2*innerHeight)
 if(!reduced)for(let [theta,v,col] of particles){f.save();f.rotate(theta);f.translate(R*v*q*1.8,0);f.fillStyle=col;f.fillRect(0,0,q<.31?R*.16*v:7,2+v*3);f.restore()}f.restore()}
function tick(ms){
 let dt=min(.2,(ms-last)/1000);last=ms
 if(state==='auto')target=clamp(target+dt*.84)
 if(state==='ready'||state==='auto'){
 let k=410-204*cos(2*PI*target),old=progress,goal=target>.965?1:target-.052*sin(2*PI*target)-.065*target**6
 for(let a=dt;a>0;a-=.006){let h=min(a,.006);velocity+=((goal-progress)*k-1.86*Math.sqrt(k)*velocity)*h;progress=clamp(progress+velocity*h)}
 shake=min(1,Math.abs(velocity)*.45)*sin(progress*80)
 if(Math.floor(old*90)!==Math.floor(progress*90))sound(1700+min(4,velocity)*690,.18,.06)
 if(progress>=.986){progress=1;rip()}}
 let age=state==='burst'?(ms-start)/1000:0
 if(state!=='done')pack(ms/1000,max(0,age))
 if(state==='burst'){flash(max(0,age));if(age>.48&&!selection.hidden)show();if(age>.89){state='done';f.clearRect(0,0,innerWidth,innerHeight)}}
 requestAnimationFrame(tick)}
foil.onpointerdown=e=>{if(state!=='ready'||active)return;prepare();foil.setPointerCapture(e.pointerId);active=[e.clientX,target]}
foil.onpointermove=e=>{if(!active||!foil.hasPointerCapture(e.pointerId))return;target=max(target,clamp(active[1]+(e.clientX-active[0])/(s*650)))}
foil.onpointercancel=foil.onpointerup=()=>{active=null;if(target>.01&&target<.965)tip.textContent='继续向右撕　→'}
openPack.onclick=()=>{if(state==='ready'){prepare();state='auto';active=null}}
function show(){
 selection.hidden=true;results.hidden=false
 const prizes=collect(sku,order),buttons=[]
 heading.textContent=ticket?describe(ticket.ks):name(sku);amount.textContent=(ticket?cash(valueOfBox(ticket.ks))+(bonus?' · '+bonus:''):cost(sku))+' · '+prizes.length+' 张卡'
 note.textContent='点卡背翻开，点正面放大'
 prizes.forEach(({id,g,fresh,s,q},j)=>{
 let b=document.createElement('button');buttons.push(b);b.className='tile'
 b.style.setProperty('--i',j);b.style.setProperty('--dx',((prizes.length-1)/2-j)*13+'vw')
 b.innerHTML='<i><span class="reverse"><img src="0.webp" alt="">0'+(j+1)+'</span><span class="front"></span></i><small>'+grades[g]+' · '+(fresh?'NEW':'+1 分')+'</small>'
 b.setAttribute('aria-label','翻开第 '+(j+1)+' 张')
 let el=card(id,g);el.style.pointerEvents='none';el.tabIndex=-1;b.querySelector('.front').append(el)
 b.onclick=()=>{
 if(b.classList.contains('show'))return inspect(id,g,name(s))
 prepare();b.classList.add('show');sound(2500+g*700,.13,.24)
 b.setAttribute('aria-label',name(s)+' '+grades[g]+' 查看详情')
 document.body.style.setProperty('--b',['#422235','#263e7b','#7b491a','#3c2a79'][g])
 if(g&&!reduced)b.animate([{filter:'brightness(1)'},{filter:'brightness(1.65) drop-shadow(0 0 22px '+colors[g]+')'},{filter:'brightness(1)'}],{duration:1050})
 if(buttons.every(x=>x.classList.contains('show'))){flip.hidden=true;note.textContent='已入藏 · 新卡 '+prizes.filter(r=>r.fresh).length+' 张，重复卡每张 +1 分'}
 };deck.append(b)
 })
 flip.onclick=()=>{flip.hidden=true;buttons.forEach((b,j)=>setTimeout(()=>{if(!b.classList.contains('show'))b.click()},j*300))}
}
if(ticket)back.textContent='放入荣誉馆';back.onclick=()=>location.href=ticket?'./#hall':'./#album'
document.body.style.setProperty('--a',aColor);document.body.style.setProperty('--b',bgColor)
onresize=size;size();requestAnimationFrame(tick);openPack.disabled=false
