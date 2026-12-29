import {ticket,boxName,bonus,describe,cash,valueOfBox} from './core.js?v=261229b'
import {name as label,packs,colors,number} from "./core.js?v=261229b"
import {grad} from './art.js?v=261229b'
export function skinFor(sku,logo){
 const skin=document.createElement('canvas');skin.width=720;skin.height=1000
 const p=skin.getContext('2d'),idx=sku-24,mystery=false
 function text(str,x,y,n,col='#fff',font='bold'){p.font=font+' '+n+'px Arial,sans-serif';p.fillStyle=col;p.fillText(str,x,y,640)}

 let [name,num,sub,value,items,a,b]=idx>=0?packs[idx]:[label(sku),number(sku%12),'DOUBLE EDITION',0,[],'#fa3978',true?"#45237b":"#815120"]
 if(ticket?.ks.length>1){num="MV";name="混合补给";sub=ticket.ks.length+" CARDS"}else if(mystery){a='#b19aff';b='#482478';num='?';name='神秘补给';sub='MYSTERY PACK'}
 p.clearRect(0,0,720,1000);p.save();p.beginPath()
 for(let i=0;i<=720;i+=12)p.lineTo(i,i%24?0:10)
 for(let i=720;i>=0;i-=12)p.lineTo(i,i%24?1000:990)
 p.closePath();p.clip()
 p.fillStyle=grad(p,0,50,640,970,['#19162a',b,a,b,'#141321']);p.fillRect(0,0,720,1000)
 p.strokeStyle='#fff6';p.lineWidth=2
 for(let j=0;j<12;j++){p.beginPath();p.ellipse(310,530,445+j*12,145+j*15,-.54,0,Math.PI*2);p.stroke()}
 p.save();p.filter='brightness(0) invert(1)';p.drawImage(logo,6,123,333,153);p.restore()
 p.textAlign='right';text('MV   /   0'+(idx<0?'S':idx+1),656,196,27);text(ticket?.ks.length>1?ticket.ks.length+' CARDS':idx>=0?'06   CARDS':'02   CARDS',656,235,22,'#fffc')
 p.textAlign='center'
 let metal=grad(p,122,280,530,675,['#e5feff','#fff','#ffcce3','#fffffb','#9ee1ff','#fff'])
 p.save();p.translate(335,648);p.scale(.87,1.12);p.shadowColor='#11062866';p.shadowOffsetY=13;text(num,0,0,num==='冬'?318:426,metal,'italic 1000');p.restore()
 text(name,360,763,58);text(sub,360,825,29,'#fff')
 p.fillStyle='#ffffff88';p.fillRect(65,861,590,2);text(idx<0?'SINGLE     /     LIMITED':idx===2?'WINTER TRAINING     /     1 套':'MARATHON     /     42.195 KM',360,910,23)
 p.fillStyle='#0f0d2294';p.fillRect(0,55,720,72);p.setLineDash([10,9]);p.beginPath();p.moveTo(0,120);p.lineTo(720,120);p.stroke();p.setLineDash([]);text('▶    从  此  撕  开       ────────      TEAR   HERE    ››',360,100,24)
 p.fillStyle=grad(p,0,0,720,0,['#0008','#fff4','#0003','#0000','#fff1','#0003','#fff4','#0009']);p.fillRect(0,0,720,1000)
 for(let y of [0,944])for(let x=0;x<720;x+=9){p.fillStyle=grad(p,x,y,x+9,y,['#0009','#fff7','#0001']);p.fillRect(x,y,9,56)}
 for(let j=0;j<110;j++){let x=Math.random()*720,y=Math.random()>.5?57:945,d=y<100?1:-1;p.fillStyle=grad(p,x,y,x+10,y+50*d,['#fff2','#fff0']);p.beginPath();p.moveTo(x,y);p.lineTo(x+12,y);p.lineTo(x+Math.random()*65-33,y+Math.random()*155*d);p.fill()}
 p.restore();return skin
}
