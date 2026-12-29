import {ticket,boxName,bonus,describe,cash,valueOfBox} from './core.js?v=261229b'
import {sku,order,products,name,cost,grades,colors,collect,next,single} from "./core.js?v=261229b"
import {skinFor} from "./skin.js?v=261229b"
import {product} from "./art.js?v=261229b"
import {inspect,meta} from "./flash.js?v=261229b"
if(!order||!products.includes(sku))location.replace("./#draw")
const sealed=ticket?.ks.length>1||!single(sku),level=0,title=ticket?describe(ticket.ks):name(sku);let prize
title1.textContent=boxName||title
document.querySelector('small').textContent=(ticket?'随机补给':cost(sku))+' · 模拟体验'
const $=id=>document.getElementById(id),c=$('art').getContext('2d'),b=$('bg').getContext('2d'),{sin,cos,PI,abs,min,max}=Math,clamp=t=>min(1,max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),pink=ticket?['#b33964','#176bbe','#b46f20','#7143c4'][ticket.t]:level?colors[level]:'#e51a5e'
let logo=document.images[0];await logo.decode()
let scan=sealed?skinFor(sku,logo):await product(sku)
let r=scan.width,d=scan.height,l=0,u=0
function surface(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
function gel(h){let w=h*(r-l)/(d-u),scale=min(1,h*.71/w);c.drawImage(scan,l,u,r-l,d-u,-w*scale/2,-h*(1+scale)/2,w*scale,h*scale)}
let im=b.createImageData(840,760)
for(let i=0;i<840*760;i++){let x=(i%840-440)/340,y=(Math.floor(i/840)-350)/334,a=Math.atan2(y,x),R=Math.hypot(x,y),t=a+R*2+.35*sin(4*x+1.4*y),f=sin(10*R+2*sin(3*t+R)+1.3*cos(4*t)+sin(5*y)),k=(1+f)/2,q=(k**6*.66+k**25*.38+k*.23)*(.55+.45*cos(t*3))*min(1,R*1.8),n=Math.random()*7;im.data.set([14+196*q+n,10+44*q+n,25+99*q+n,235],i*4)}
b.putImageData(im,0,0)
function grad(ctx,x,y,X,Y,colors){let g=ctx.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function type(ctx,s,x,y,size,color='white',weight='bold',align='center'){ctx.fillStyle=color;ctx.textAlign=align;ctx.font=weight+' '+size+'px Arial,sans-serif';ctx.fillText(s,x,y)}
let tex=[]
for(let i=0;i<4;i++){
let p=surface(960,960);p.fillStyle=grad(p,0,0,940,870,['#f8f6f4','#ece8e9','#c8c6cc']);p.fillRect(0,0,960,960)
p.strokeStyle='#a39ba65c';p.lineWidth=3
for(let j=0;j<8;j++){p.beginPath();p.ellipse(790,640,660+j*31,228+j*27,-.52,0,PI*2);p.stroke()}
if(i%2===0){p.drawImage(logo,38,232,884,407);type(p,'T R A C K    S E R I E S     /     0 1',480,708,24,'#361f30');type(p,ticket?'随 机 补 给 盲 盒':sku>=24&&sku<27?'套 餐 补 给 盲 盒':'单 品 补 给 盲 盒',480,774,39,'#241825')}
else{type(p,'MV',480,625,382,pink,'italic 900');type(p,'42.195 KM     /     RACE DAY',480,731,29,'#292130')}
p.fillStyle=grad(p,0,0,950,180,['#ff477d',pink,'#bb0043']);p.fillRect(0,0,960,201);type(p,i%2?'///    42.195 KM':'M O T I O N V I T A',480,124,40)
p.fillStyle='#2c1226';p.fillRect(0,201,960,37);p.fillStyle=pink;p.fillRect(0,911,960,49)
for(let j=0;j<98000;j++){p.fillStyle=Math.random()<.5?'#ffffff26':'#18001913';p.fillRect(Math.random()*960,Math.random()*960,2,2)}tex.push(p.canvas)}
let W,H,S,A,P=.255,cy,progress=0,lift=0,reveal=0,angle=0,mode=0,drag=null,auto=false,cardView=false,tilt=0,tearAt=0
function size(){W=art.clientWidth;H=art.clientHeight;let ratio=min(2,devicePixelRatio);art.width=W*ratio;art.height=H*ratio;c.setTransform(ratio,0,0,ratio,0,0)}
onresize=size;size()
function pt(x,y,z){return [W/2+S*(cos(A)*x-sin(A)*z),cy+S*((sin(A)*x+cos(A)*z)*sin(P)-y*cos(P))]}
function poly(points,col,stroke){c.beginPath();points.forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.stroke()}}
function quad(a,b,h,j,col){poly([pt(a,h,b),pt(j,h,b),pt(j,h,j),pt(a,h,j)],col)}
function face(i,t,y){let k=i*PI/2;return pt(sin(k)+t*cos(k),y,cos(k)-t*sin(k))}
function panel(i,top,bt,shift){let a=face(i,-1,top+shift),b=face(i,1,top+shift),f=face(i,-1,bt+shift),h=(1-top)*480,ht=(top-bt)*480
c.save();c.transform((b[0]-a[0])/960,(b[1]-a[1])/960,0,(f[1]-a[1])/ht,...a);c.drawImage(tex[i],0,h,960,ht,0,0,960,ht)
c.fillStyle='rgba(19,3,29,'+(.44*(1-cos(A-i*PI/2))+(i%2?.16:0))+')';c.fillRect(0,0,960,ht);c.fillStyle=grad(c,0,0,960,0,['#ffffff48','#ffffff00','#ffffff00','#18031c12']);c.fillRect(0,0,960,ht);c.strokeStyle='#ffffff77';c.lineWidth=4;c.strokeRect(0,0,960,ht);c.restore()}
function strip(t){let pos=4*t,i=min(3,Math.floor(pos)),part=pos-i
for(let n=i;n<4&&t<1;n++){if(cos(A-n*PI/2)<=0)continue;let x=n===i?part*2-1:-1,a=face(n,x,.59),f=face(n,x,.50);poly([a,face(n,1,.59),face(n,1,.50),f],grad(c,...a,...f,['#ffc2cd','#fa2066','#a00037','#ff82ad']))}
if(!t)return
let a=face(i,part*2-1,.545),len=min(1,t*10),time=performance.now()/1000,off=t===1?clamp((performance.now()-tearAt)/600):0
if(off>=1)return
c.save();c.globalAlpha*=1-off;c.shadowColor='#30001f99';c.shadowBlur=7;c.shadowOffsetY=6
let prev
for(let j=0;j<=80;j++){let s=j/80,w=sin(s*5+time*2),x=a[0]-S*len*((.39-.15*strain)*sin(s*4.8)+.44*s+.24*strain*s+.14*s*w+off*2),y=a[1]+S*(len*(.34*(1-cos(s*5.8))+.32*s+w*.09*s)+off*off*4-off*2),v=S*.048*cos(s*5),edge=[[x,y-v],[x,y+v]];if(prev)poly([prev[0],edge[0],edge[1],prev[1]],cos(s*5)>0?'hsl(341 88% '+(53+17*sin(s*14))+'%)':'#ffd4dc');prev=edge;c.shadowBlur=0;c.shadowOffsetY=0}c.restore()}
function box(t){let gap=.48*lift*(1-.8*charge)+fly*4
quad(-1,-1,.57,1,'#370b22')
if(lift&&!fly){for(let i=0;i<4;i++)if(cos(A-i*PI/2)>0)poly([face(i,-1,.58),face(i,1,.58),face(i,1,.58+gap),face(i,-1,.58+gap)],grad(c,0,cy-S,0,cy,['#ffc2cd','#fff','#ff95ae']));c.save();c.shadowColor='#ff5186';c.shadowBlur=lift*70;quad(-.98,-.98,.58,.98,'#fff1ee');c.restore()}
for(let i=0;i<4;i++)if(cos(A-i*PI/2)>.0001){panel(i,.58,-1,0)}
c.save();c.translate(W/2,cy);c.translate(S*fly*1.3,-S*fly*2);c.rotate(fly*.83);c.translate(-W/2,-cy);for(let i=0;i<4;i++)if(cos(A-i*PI/2)>0)panel(i,1,.58,gap)
quad(-1,-1,1+gap,1,grad(c,W/2-S,cy-S,W/2+S,cy-S,['#ff90a8','#f63674','#ba0647']))
c.save();let a=pt(0,1+gap,0);c.transform(cos(A),sin(A)*sin(P),-sin(A),cos(A)*sin(P),...a);type(c,'///',0,S*.22,S*.72,'#fff','italic 900');c.restore()
c.restore();strip(progress)
if(lift&&!fly){let g=c.createRadialGradient(W/2,cy-.6*S,0,W/2,cy-.6*S,1.6*S);g.addColorStop(0,'#ffe6edbb');g.addColorStop(1,'#ff3a7200');c.globalAlpha*=lift;c.fillStyle=g;c.fillRect(0,0,W,H)}}
function race(){let z=.73
for(let i=15;i>=0;i--){let a=pt(0,-z-i*.015,0);c.beginPath();c.ellipse(...a,S*1.66,S*1.66*sin(P),0,0,7);c.fillStyle=i===0?'#332839':i===6?pink:'#120e1e';c.fill()}
c.save();c.transform(cos(A)*S,sin(A)*sin(P)*S,-sin(A)*S,cos(A)*sin(P)*S,...pt(0,-z,0))
for(let i=0;i<4;i++){c.beginPath();c.arc(0,0,1.54-i*.158,0,7);c.strokeStyle=i===0?'#ffa4bc':'#b01d4b';c.lineWidth=.16;c.stroke();c.lineWidth=.009;c.strokeStyle='white';c.stroke()}
for(let i=0;i<8;i++)for(let j=0;j<3;j++){c.fillStyle=(i+j)%2?'white':'#171524';c.fillRect(.99+.076*i,.076*j,.077,.077)}
c.fillStyle='#05031199';c.beginPath();c.ellipse(0,0,.68,.27,0,0,7);c.fill();c.restore()
let objects=[]
for(let [x,k] of [[-1,-.34],[1,-.34],[-.94,.65],[.94,.65]]){let a=pt(x,-z,k);objects.push([a[1],()=>{c.save();c.translate(...a);c.scale(S/120,S/120);if(k<0){c.fillStyle='#b9afbc';c.fillRect(-2,-100,4,100);c.fillStyle='#18172a';c.fillRect(-28,-109,56,40);type(c,x<0?'21':'42',0,-85,22,'white','italic 900');type(c,'KM',0,-74,9,pink)}else{poly([[-11,0],[-3,-32],[3,-32],[11,0]],pink);c.fillStyle='white';c.fillRect(-7,-17,14,5);c.fillRect(-14,0,28,3)}c.restore()}])}
if(mode===3)objects.push([pt(0,-z,0)[1],()=>{c.save();c.translate(...pt(0,-z,0));c.shadowColor=colors[level]+'aa';c.shadowBlur=22;gel(S*2.55);c.restore()}]);objects.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())}
let target=0,pos=0,vel=0,last=0,charge=0,fly=0,strain=0,start=0,prevCue=-1,spin=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let audio,noise
function enable(){try{if(!audio){audio=new AudioContext();noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}audio.resume()}catch{}}
function fx(hz,to,len,volume,bass=false){
 if(!audio||!noise)return
 let t=audio.currentTime,g=audio.createGain(),src=bass?audio.createOscillator():audio.createBufferSource(),f=audio.createBiquadFilter()
 if(!bass){src.buffer=noise;f.type='bandpass';f.Q.value=1.1}
 let freq=bass?src.frequency:f.frequency
 freq.setValueAtTime(hz,t);freq.exponentialRampToValueAtTime(to,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 src.connect(f);f.connect(g);g.connect(audio.destination);src.start(t);src.stop(t+len)
}
function advance(dt,ms){
 if(mode>=2)return
 if(auto){if(!mode)target=min(1,target+dt*.6);else if(ms-tearAt>460)target=min(1,target+dt*1.55)}
 let tension=mode?target**2:((1+cos(2*PI*target))*.5)**3
 let goal=mode?target**1.45:target-.046*sin(2*PI*target)-.055*target**7
 if(target>=.975)goal=1
 for(let step=dt;step>0;step-=.008){
 let h=min(step,.008),k=mode?260:660-360*tension
 vel+=((goal-pos)*k-1.78*Math.sqrt(k)*vel)*h;pos+=vel*h}
 strain=min(1,abs(target-pos)*5+abs(vel)*.12)
 if(!mode){
 let old=progress;progress=max(progress,min(.999,pos))
 if(Math.floor(progress*72)>Math.floor(old*72))fx(2400+Math.random()*2300,600,.055,.065+strain*.09)
 knob.style.transform='translateX('+progress*(rail.clientWidth-54)+'px)'
 if(goal===1&&pos>.975){
 progress=1;tearAt=ms;mode=1;drag=null;pos=target=vel=0
 fx(5600,370,.19,.34);rail.className='up';knob.style.transform='';knob.textContent='⌃';hint.textContent='向上推开盒盖';rail.setAttribute('aria-label','推开盒盖');rail.setAttribute('aria-orientation','vertical')
 }
 }else{
 lift=clamp(pos);knob.style.transform='translateY('+(-lift*(rail.clientHeight-52))+'px)'
 if(goal===1&&pos>.958){mode=2;start=ms;bar.hidden=skip.hidden=true;drag=null;title1.style.opacity=0;document.querySelector('small').style.opacity=0;fx(140,2200,.78,.21)}
 }
 rail.setAttribute('aria-valuenow',Math.round(100*(mode?lift:progress)))
}
const pieces=Array.from({length:76},(_,i)=>[Math.random()*6.28,.65+Math.random()*1.8,Math.random()*2+1.4,['#fff','#ff317b','#ffa8c4','#bfcde3'][i%4]])
function burst(x,y,s,time){
 if(time<0||time>1.65||reduced)return
 c.save();c.translate(x,y);c.globalAlpha=1-smooth(time/1.65)
 for(let [a,v,h,col] of pieces){
 c.save();c.translate(s*sin(a)*v*time*1.6,s*((cos(a)*v-h)*time+3.1*time*time));c.rotate(a+time*v*6);c.fillStyle=col;c.fillRect(-2,-4,4*sin(time*11+a),s*.072);c.restore()}
 let k=clamp(time/.58);c.globalAlpha=(1-k)**2;c.strokeStyle='#ffccdf'
 for(let i=0;i<3;i++){c.lineWidth=4-i;c.beginPath();c.ellipse(0,0,s*(.4+3*k+i*.19),s*(.18+1.3*k+i*.08),-.1,0,PI*2);c.stroke()}
 c.restore()
}
function frame(ms){
 let dt=min(.24,(ms-last)/1000);last=ms;advance(dt,ms)
 let t=ms/1000,q=mode===2?(ms-start)/(reduced?320:1000):0
 const ease=(a,b)=>smooth((q-a)/(b-a))
 if(mode===2&&q>=2.8){
 mode=3;auto=false;actions.hidden=false;title1.textContent=sealed?'抽到专属卡包':title;title1.style.opacity=1;document.querySelector('small').style.opacity=1
 if(!sealed){prize=collect(sku,order)[0];setTimeout(()=>{if(!document.querySelector('dialog'))inspect(prize.id,prize.g,prize.fresh?'首次获得':'重复卡 +1 分',true)},540)}
 if(ticket){document.querySelector('small').textContent=boxName+' · 模拟体验';detail.textContent=title+' · 价值 '+cash(valueOfBox(ticket.ks))+(bonus?' · '+bonus:'');if(!sealed)again.textContent='放入荣誉馆'}else detail.textContent=sealed?title+' · '+cost(sku):grades[prize.g]+' · '+meta(prize.id)[4]+' · '+meta(prize.id)[5]
 card.textContent=sealed?'继续撕卡包 →':'查看收藏卡'
 }
 c.clearRect(0,0,W,H)
 let base=min(W*.247,H*.153),y0=H*.54,turn=angle+.34*sin(t*.65)
 if(mode===3){A=turn;P=.34;S=base;cy=y0;race();requestAnimationFrame(frame);return}
 charge=ease(0,.66);fly=ease(.72,1.28)
 let launch=ease(.79,1.5),out=ease(.96,1.57),fall=ease(1.76,2.37),land=max(0,q-2.37)
 if(mode===2&&q>.72&&prevCue<1){prevCue=1;if(!reduced)bg.animate([{scale:1},{scale:1.14,offset:.28},{scale:1}],{duration:970,easing:'ease-out'});fx(190,42,.42,.35,true);fx(5200,270,.62,.41)}
 if(mode===2&&q>=2.37&&prevCue<2){prevCue=2;fx(120,42,.25,.24,true);fx(1050,110,.14,.14)}
 let rebound=mode===1?sin((ms-tearAt)*.023)*Math.exp(-(ms-tearAt)/170):0
 S=min(W*(.277-.043*sin(progress*PI)),H*.177)*(1+.055*charge)
 P=.255+.045*strain;cy=H*.469+sin(t*1.6)*5+S*(.18*charge+out*1.8)
 A=.43+progress*PI*2-.4*sin(progress*PI)+.05*sin(t)+.19*rebound
 c.save()
 if(mode===2){
 c.fillStyle='rgba(6,0,12,'+(.59*charge*(1-launch))+')';c.fillRect(0,0,W,H)
 let intensity=(1-ease(.8,1.36))*charge
 let g=c.createRadialGradient(W/2,H*.43,0,W/2,H*.43,base*3)
 g.addColorStop(0,'rgba(255,245,246,'+intensity+')');g.addColorStop(.39,'rgba(255,23,108,'+intensity*.85+')');g.addColorStop(1,'#ff005500');c.fillStyle=g;c.fillRect(0,0,W,H)
 if(!reduced)c.translate(4*sin(q*100)*intensity,2*sin(q*82)*intensity)
 }
 if(out<1){c.save();c.globalAlpha=1-out;c.translate(W/2,cy);c.rotate(.08*rebound+.035*strain*sin(100*progress));c.translate(-W/2,-cy);box(t);c.restore()}
 if(q>.79){
 let bottom=y0+base*.73*cos(.34),bounce=abs(sin(land*13))*Math.exp(-land*7)*base*.45
 let y=bottom+base*(.66*(1-launch)-.54*launch*(1-fall))-bounce
 let h=base*(1.08+1.47*launch+.23*sin(PI*launch)),rot=(1-launch)*-.38+.14*sin(launch*PI*2)-.1*(1-fall)+bounce/base*.25
 let track=ease(1.61,2.29)
 if(track){c.save();c.globalAlpha=track;A=turn;P=.34;S=base*(track+.08*sin(track*PI));cy=y0+(1-track)*base*.9;race();c.restore()}
 burst(W/2,H*.44,base,q-.81)
 c.save()
 if(out<1){
 const corners=[0,1,2,3].filter(i=>cos(A-i*PI/2)>0).flatMap(i=>[face(i,-1,.58),face(i,1,.58)]).sort((a,b)=>a[0]-b[0])
 c.beginPath();c.moveTo(0,0);for(let xy of corners)c.lineTo(...xy);c.lineTo(W,0);c.clip()
 }
 c.translate(W/2,y);c.rotate(rot)
 if(launch<1){c.save();c.globalAlpha=.38*sin(PI*launch);for(let i=1;i<=3;i++){c.translate(0,base*.13);gel(h)}c.restore()}
 c.shadowColor='#ff609b99';c.shadowBlur=24;gel(h);c.restore()
 }
 c.restore();requestAnimationFrame(frame)
}
for(let el of [rail,art]){
 el.onpointerdown=e=>{if(mode===3&&sealed){location.replace(next('tear.html'));return}if(auto||mode===2||drag)return;enable();el.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,mode===3?angle:target]}
 el.onpointermove=e=>{if(!drag||!el.hasPointerCapture(e.pointerId))return
 let dx=e.clientX-drag[0],dy=drag[1]-e.clientY
 if(mode===3){angle=drag[2]+dx*.014;tilt=max(-1,min(1,dx/100))}
 else if(mode)target=clamp(drag[2]+dy/(el===rail?rail.clientHeight-53:H*.16))
 else target=max(target,clamp(drag[2]+dx/(el===rail?rail.clientWidth-55:W*.46)))}
 el.onpointerup=el.onpointercancel=()=>{if(drag&&mode===1&&target<.975)target*=.64;drag=null;tilt=0}
}
rail.onkeydown=e=>{if(!auto&&mode<2&&['ArrowRight','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();enable();target=clamp(target+.251)}}
skip.onclick=()=>{enable();auto=true;drag=null;skip.hidden=true}
again.onclick=()=>location.href=ticket&&!sealed?'./#hall':'./#album'
card.onclick=()=>sealed?location.replace(next('tear.html')):inspect(prize.id,prize.g)
requestAnimationFrame(frame)
skip.disabled=false
