import {towns,grades,titles,key,photo} from './core.js?v=261229b'
const accents=['#288d9e','#ab3334','#375faf','#d96822','#bb567d','#19785d','#ad432e','#65814e','#ba6980','#986f32','#977249','#287ca7']
const load=url=>new Promise(done=>{let im=new Image;im.onload=()=>done(im);im.onerror=()=>done(null);im.src=url})
export async function paint(canvas,r,frame,idx,trim,back=false,sample=false,city='',zoom=false){
 let rev=canvas.rev=1+(canvas.rev||0),i=towns.indexOf(r.city),accent=accents[i]||'#317d85',gold=['#785136','#e8bb73','#fff6ca','#ad7136','#ffde94','#714b27'],silver=['#656776','#fbffff','#aaaaba','#686677','#fff','#686677'],metal=frame===1?silver:gold
 let [im,prod,logo]=await Promise.all([load(/^data:image\/(jpeg|png|webp);base64,/.test(r.pic)?r.pic:'cards-ref1.jpg'),idx>=0?load(photo(idx>=52?0:key(Math.floor(idx/4)))):null,load('0.webp')])
 if(canvas.rev!==rev)return
 canvas.width=1500;canvas.height=zoom?1500:2000
 let c=canvas.getContext('2d')
 function fill(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function grad(list,x=0,y=0,w=1500,h=600){let g=c.createLinearGradient(x,y,x+w,y+h);list.forEach((a,j)=>g.addColorStop(j/(list.length-1),a));return g}
 function text(s,x,y,size,col='#fff',width=1300,align='center'){c.fillStyle=col;c.textAlign=align;c.font='bold '+size+'px Arial,"PingFang SC",sans-serif';c.fillText(s,x,y,width)}
 function disk(rad,color){c.fillStyle=color;c.beginPath();c.arc(0,0,rad,0,Math.PI*2);c.fill()}
 function crop(pic,x,y,w,h){if(!pic)return;let z=Math.max(w/pic.width,h/pic.height);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(pic,x+(w-pic.width*z)/2,y+(h-pic.height*z)/2,pic.width*z,pic.height*z);c.restore()}
 function medal(){
 c.save();c.translate(1060,1000);let m=grad(gold,-270,-100,540,240)
 for(let j=0;j<12;j++){disk(268,'#6c4827');c.translate(0,-2)}
 disk(268,m);disk(252,'#4d321c');disk(248,m);disk(238,accent);disk(228,grad(['#10171e',accent,'#0a141c'],-180,-230,320,480))
 for(let a=0;a<120;a++){fill(-2,-249,4,a%5?6:12,'#583215');c.rotate(Math.PI/60)}
 text(back?r.date:r.city,0,-124,48,m,260)
 if(back){text(r.runner,0,-14,55,m,360);text(r.clock,0,75,68,m,370)}
 else{
 c.save();c.beginPath();c.arc(0,0,193,0,Math.PI*2);c.clip()
 for(let j=-10;j<=10;j++){let h=22+Math.abs(Math.sin(j*9+i))*57;fill(j*20,58-h,15,h,'#ffffff38')}
 if(i===0){for(let j=0;j<2;j++){let x=-90+j*93;c.beginPath();c.moveTo(x,57);c.quadraticCurveTo(x+10,-30,x+75,-103+j*20);c.lineTo(x+77,57);c.fillStyle=m;c.fill();for(let y=-70;y<52;y+=11)fill(x+59,y,10,4,accent)}}
 else if([1,4,5,10].includes(i)){
 let floors=i===5?6:i===4?4:3
 for(let j=0;j<floors;j++){let y=45-j*135/floors,w=(i===5?72:122)-j*10
 fill(-w*.64,y-22,w*1.28,24,m);for(let x=-3;x<=3;x++)fill(x*w/6,y-17,5,16,accent)
 c.beginPath();c.moveTo(-w,y-32);c.quadraticCurveTo(-w*.8,y-14,0,y-53);c.quadraticCurveTo(w*.8,y-14,w,y-32);c.lineTo(w*.7,y-21);c.lineTo(-w*.7,y-21);c.fillStyle=m;c.fill()}}
 else if([3,6,9,11].includes(i)){
 for(let s of [-1,1]){c.beginPath();c.moveTo(0,50);c.quadraticCurveTo(s*(i===3?-44:72),-42,s*82,-94);c.lineTo(s*(i===11?148:108),52);c.strokeStyle=m;c.lineWidth=8;c.stroke();if(i===11)c.fill();else for(let y=-55;y<40;y+=20)fill(s*81,y,4,111-y,m)}}
 else if(i===7||i===8){for(let j=0;j<5;j++){c.rotate(Math.PI*2/5);c.save();c.translate(0,-52);disk(41,m);c.restore()}disk(34,accent);disk(20,m)}
 else for(let j=-2;j<=2;j++){let h=125-Math.abs(j)*32+Math.sin(i+j)*20;fill(j*53-17,55-h,34,h,m);fill(j*53-2,34-h,4,23,m);if(i===2) {c.save();c.translate(j*53,70-h);disk(23,m);c.restore()}}
 for(let j=0;j<3;j++)for(let x=-210;x<210;x++)fill(x,57+14*j+6*Math.sin(x/22),2,5,m)
 c.restore();text(r.km+' KM',0,146,39,m,276)}
 text('FINISHER',0,192,21,m);c.restore()}
 if(zoom){c.translate(-1370,-1202);c.scale(2,2);medal();return}
 let edge=[['#26140c','#865538','#351e15','#68432e','#170f0b'],silver,gold,['#7cabb9','#eed5ff','#ffdda7','#73f6ff','#ae85d8']][frame]
 fill(0,0,1500,2000,grad(edge));for(let n=0;n<2200;n++)fill(0,Math.random()*2000,1500,1,'#0001')
 fill(38,38,1424,1924,'#100d0c');fill(49,49,1402,1902,grad(metal));fill(54,54,1392,1892,grad(['#232932','#080a10','#1d1f26'],0,0,600,1900))
 if(trim.includes('银翼'))for(let x of [70,1310])for(let y of [70,1800])fill(x,y,120,120,grad(silver))
 if(logo)c.drawImage(logo,110,109,216,216*logo.height/logo.width)
 text('M O T I O N V I T A    /    '+r.date.slice(0,4),1376,162,29,'#f4dcb6',780,'right')
 text(r.city+'   /   '+(r.event||'完赛纪念'),112,310,82,'#fff',1250,'left')
 fill(110,365,1280,2,grad(metal))
 crop(im,110,420,624,580);fill(110,420,624,580,grad(['#08091410','#08091403','#060712ed'],0,550,0,450))
 text(r.pic?'FINISH LINE':'RACE DAY    /    赛事配图',143,950,28,'white',560,'left')
 for(let sign of [-1,1]){c.save();c.translate(1060,955);c.rotate(sign*.28);let ribbon=trim.includes('极光')?edgeColor():['#16192c',accent,accent,'#101425'];function edgeColor(){return ['#68d5de','#9a67ae','#e498a8']}
 fill(-90,-555,180,555,grad(ribbon,-90,0,180,0));for(let n=-555;n<0;n+=4)fill(-90,n,180,1,'#fff2');for(let x of [-74,74])fill(x,-555,3,555,'#fff9');c.rotate(-Math.PI/2);text('MOTIONVITA   /   '+r.date.slice(0,4),344,10,30,'#fff',376);c.restore()}
 medal()
 c.save();c.translate(110,1050);fill(0,0,624,413,'#ece9df');fill(0,0,624,86,accent)
 text(r.city+'   /   '+r.date,312,56,37,'white',495);text(r.bib||'MV 0001',312,259,132,'#14171c',552);text(r.runner+'    ·    '+r.km+' KM',312,355,40,'#232632',520)
 for(let x of [24,600])for(let y of [24,389]){c.save();c.translate(x,y);disk(11,'#9f998b');disk(7,'#1d2024');c.restore()}
 for(let x=0;x<624;x+=3)fill(x,0,1,413,'#0000000a');c.restore()
 let hue=['#adb9c1','#76cafe','#ffcd71','#89ffe0'][idx%4]||accent
 fill(795,1310,592,153,grad(idx%4===3?['#94d8ff','#f3addb','#fff890','#74ffdd']:[hue,'#ffffff'],795,1310,592,0));fill(800,1315,582,143,'#171d28')
 if(prod){let z=Math.min(134/prod.height,125/prod.width);c.drawImage(prod,872-prod.width*z/2,1386-prod.height*z/2,prod.width*z,prod.height*z)}
 text(idx<0?'留给你的第一张闪卡':titles[Math.floor(idx/4)],1154,1378,39,'#fff',404)
 text(idx<0?'COLLECTIBLE':(city?city+'限定  ·  ':'')+grades[idx%4]+'   /   MV '+String(idx+1).padStart(2,'0'),1154,1427,27,hue,404)
 fill(110,1528,1277,217,grad(trim.includes('鎏金')?gold:metal));fill(118,1536,1261,201,'#191a20')
 text(r.clock,155,1669,102,'#fff',593,'left');let pace=Math.round(r.sec/+r.km);text('平均配速   '+Math.floor(pace/60)+'′'+String(pace%60).padStart(2,'0')+'″ / km',1050,1655,43,'#f5d695',555)
 text(sample?'样板展示    /    不计入个人成绩':'个人记录    /    '+r.date+'    ·    '+r.runner,750,1856,36,'#cecac4',1200)
 fill(54,54,1392,1892,grad(['#ffffff1d','#ffffff00','#ffffff09','#ffffff00'],0,0,1300,770))
}
