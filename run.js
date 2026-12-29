import {db,read,write,kits,complete,titles} from './core.js?v=261229b'
import {cities} from './geo.js'
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0')
const now=new Date(),today=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
function time(sec){return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(pad).join(':')}
async function poster(lines,pic='cards-ref1.jpg'){
 let canvas=$('#result'),c=canvas.getContext('2d')
 let [bg,logo,brush]=await Promise.all([pic,'0.webp','p-brush.png'].map(async url=>{let i=new Image;i.src=url;await i.decode();return i}))
 let s=Math.max(1080/bg.width,1440/bg.height);c.drawImage(bg,(1080-bg.width*s)/2,(1440-bg.height*s)/2,bg.width*s,bg.height*s)
 let shade=c.createLinearGradient(0,0,0,1440);['#061124d9','#12121b63','#1a1325ab','#111020f2','#100e19'].forEach((v,i)=>shade.addColorStop(i/4,v));c.fillStyle=shade;c.fillRect(0,0,1080,1440)
 c.save();c.filter='brightness(0) invert(1)';c.drawImage(logo,50,40,260,120);c.drawImage(brush,720,52,300,100);c.restore()
 c.fillStyle='#f53066';c.fillRect(66,1214,950,6)
 lines.forEach(([t,y,size,color='white'])=>{c.fillStyle=color;c.font='bold '+size+'px Arial,sans-serif';c.fillText(t,66,y,946)})
 const link=$('#download');link.href=canvas.toDataURL();link.download='MotionVita-'+today+'.png';link.hidden=false;canvas.scrollIntoView({block:'nearest'})
}
const output='<canvas id="result" width="1080" height="1440"></canvas><a hidden id="download" class="primary">保存高清纪念卡 ↓</a>'
export function recordForm(popup,training,r,refresh){
 let old=!!r?.sec
 popup('<label>RUNNER PASSPORT</label><h2>'+(old?'我的纪念卡':training?'记录训练':'点亮完赛城市')+'</h2><form id="raceform" '+(old?'hidden':'')+'><label>昵称<input name="runner" maxlength=14 required></label><label>城市<input list="list" maxlength=16 required name="city" placeholder="如 厦门"><datalist id="list">'+Object.keys(cities).map(t=>'<option>'+t+'</option>').join('')+'</datalist></label><label>日期<input type=date name="date" max="'+today+'" required></label><label>距离 · km'+(training?'<input name="km" type=number min=".01" max="1000" step=".01" required>':'<select name="km"><option value="42.195">全马</option><option value="21.0975">半马</option><option>100</option><option>50</option><option>10</option><option>5</option></select>')+'</label><label>用时 · 时:分:秒<input name="clock" pattern="[0-9]{1,2}:[0-5][0-9]:[0-5][0-9]" placeholder="03:28:46" required></label><label>号码布<input name="bib" maxlength=12></label><label>赛事或训练名称<input name="event" maxlength=24></label><label>使用补给<select name="fuel"><option value="">不展示</option>'+titles.map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>荣誉徽章<select name="medal"><option value="">不佩戴</option>'+kits.filter(k=>complete(k[1])).map(k=>'<option>'+k[0]+'</option>').join('')+'</select></label><label>自选照片<input type=file accept="image/*" name="avatar"></label><details><summary>自定义地点坐标</summary><p>城市列表以外的地点可输入经纬度，否则只在足迹列表中点亮。</p><input type=number step=any name=lon min=-180 max=180 placeholder="经度"><input type=number step=any name=lat min=-90 max=90 placeholder="纬度"></details><button class="primary">保存并生成纪念卡</button></form><div id="resultBox" hidden>'+output+'</div>')
 const form=$('#raceform'),f=form.elements
 f.runner.value=read('mvRunner','跑者');f.city.value=r?.city||'';f.date.value=today
 async function show(a){
 $('#resultBox').hidden=false;form.hidden=true
 const pace=Math.round(a.sec/a.km),prior=read('mvRuns',[]).filter(o=>o.runner===a.runner&&o.date<a.date&&!o.training&&+o.km===+a.km)
 const gain=prior.length?Math.min(...prior.map(o=>o.sec))-a.sec:0
 await poster([[a.city,305,108],[a.date+'  /  '+a.km+' KM    '+(a.event||''),390,44],[a.training?'TRAINING  /  训练记录':gain>0?'PERSONAL BEST  /  提升 '+time(gain):'FINISHER  /  完赛纪念',827,44,'#ff92b1'],[a.clock,1020,206],[a.runner+'   '+(a.bib?'#'+a.bib:'')+'   ·   '+Math.floor(pace/60)+'′'+pad(pace%60)+'″ / km',1140,56],[[a.medal,a.fuel,'个人记录'].filter(Boolean).join('   /   '),1320,38]],a.pic||undefined)
 }
 if(old)show(r)
 form.onsubmit=async e=>{
 e.preventDefault();let a=Object.fromEntries(new FormData(form));let file=a.avatar;delete a.avatar
 a.runner=a.runner.trim();a.city=a.city.trim().replace(/市$/,'');a.training=!!training;a.sec=a.clock.split(':').reduce((s,n)=>60*s+Number(n),0)
 if(!a.runner||!a.city||!a.sec)return alert('请填写昵称、城市和有效用时。')
 if(a.lon&&a.lat)a.xy=[+a.lon,+a.lat]
 let list=read('mvRuns',[]);if(list.some(o=>o.date===a.date&&o.city===a.city&&o.runner===a.runner&&o.sec===a.sec&&+a.km===+o.km))return alert('这条记录已经保存。')
 if(file?.size){try{let im=await createImageBitmap(file),can=document.createElement('canvas'),s=Math.min(1,1280/Math.max(im.width,im.height));can.width=im.width*s;can.height=im.height*s;can.getContext('2d').drawImage(im,0,0,can.width,can.height);a.pic=can.toDataURL('image/jpeg',.8)}catch{return alert('照片读取失败，请更换 JPEG 或 PNG。')}}
 list.push(a);write('mvRuns',list);write('mvRunner',a.runner);refresh();recordForm(popup,training,a)
 }
}
export function cityPoster(popup,t,r){popup(output);poster([[t,337,122],['CITY FINISHER',417,50],['累计完赛',826,46,'#ff93b1'],[r.length+' 场',1025,185],[r.at(-1).date+'  /  '+r.at(-1).clock,1130,56],['MOTIONVITA    /    城市纪念',1322,42]],'cards-ref2.jpg')}
export function report(popup,list){
 let y=new Date().getFullYear();popup('<h2>我的年度报告</h2><select id="annual">'+[...new Set([y,...list.map(o=>o.date.slice(0,4)*1)])].map(t=>'<option>'+t+'</option>').join('')+'</select>'+output)
 function paint(){let yr=$('#annual').value,a=list.filter(r=>r.date.startsWith(yr)),r=a.filter(q=>!q.training),tot=+a.reduce((s,v)=>s+Number(v.km),0).toFixed(2),pbs=r.filter(v=>{let prev=list.filter(o=>!o.training&&o.date<v.date&&o.runner===v.runner&&+o.km===+v.km);return prev.length&&prev.every(o=>o.sec>v.sec)}).length
 let fastest=r.slice().sort((a,b)=>a.sec/a.km-b.sec/b.km)[0]
 poster([[yr,324,130],['YEAR IN RUNNING',400,53],[r.length+' 场完赛   /   '+new Set(r.map(o=>o.city)).size+' 座城市   /   '+pbs+' 次 PB',777,50,'#ffa3bc'],[tot+' KM',966,156],['训练 '+(a.length-r.length)+' 次    ·    新卡 '+db.history.filter(h=>h.fresh&&new Date(h.date).getFullYear()==yr).length+' 张',1116,51],[fastest?'最快配速场次  '+fastest.city+'   '+fastest.km+' KM   '+fastest.clock:'MOTIONVITA   /   我的跑步年',1310,38]],'cards-ref20.jpg')}
 $('#annual').onchange=paint;paint()
}
