import {db,grades,products,key,photo,name,cost,kits,complete,has,idOf,items,buy,unit,cash,price,combo,packs,read,write,fees,redeem,save,migrate,titles} from './core.js'
import {card,inspect,meta} from './flash.js'
import {skinFor} from './skin.js'
import {atlas,cities} from './geo.js'
import {recordForm,report,cityPoster} from './run.js'
const $=s=>document.querySelector(s),main=$('main'),sheet=$('#sheet'),img=$('header img')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const tab=['home','draw','album','challenge','me'],nav=['足迹','拆盲盒','收藏馆','挑战','我的']
const symbols=['M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17','M2 8l10-5 10 5v10l-10 5-10-5zM2 8l10 5 10-5M12 13v10M7 5.5l10 5','M8 4h13v17H8zM4 6v13M1 9v7M12 12h5M14.5 9.5v5','M6 3h12v7a6 6 0 0 1-12 0zM6 5H2q0 7 4 7M18 5h4q0 7-4 7M12 16v5M7 21h10','M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 22a9 8 0 0 1 18 0']
$('nav').innerHTML=tab.map((k,i)=>'<a href="#'+k+'"><svg viewBox="0 0 24 24"><path d="'+symbols[i]+'"/></svg>'+nav[i]+'</a>').join('')
const year=new Date().getFullYear(),runs=()=>read('mvRuns',[]).sort((a,b)=>a.date.localeCompare(b.date)),races=r=>r.filter(a=>!a.training),full=r=>races(r).filter(a=>+a.km===42.195),km=r=>+r.reduce((s,a)=>s+Number(a.km),0).toFixed(2),unique=r=>[...new Set(r.map(a=>a.city))],best=r=>r.length?r.reduce((a,b)=>a.sec<b.sec?a:b).clock:'—',nCards=()=>Object.keys(db.cards).length
const demo=['厦门','武汉','上海','北京'].map((city,i)=>({city,date:year+'-0'+(i+1)+'-10',km:'42.195',clock:'03:3'+(5-i)+':10',sec:12910-60*i}))
let focusYear=0,distance=0,example=false,pack=0,grade=-1,only=false
function popup(html){sheet.innerHTML='<button data-act="close" class="x" aria-label="关闭">×</button>'+html;if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
const btn=(act,label,arg='',cls='')=>'<button class="'+cls+'" data-act="'+act+'" data-v="'+esc(arg)+'">'+label+'</button>'
const lead=(tag,title,extra='')=>'<div class="lead"><div><label>'+tag+'</label><h1>'+title+'</h1></div>'+extra+'</div>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
const bar=(n,m)=>'<div class="bar"><i style="width:'+Math.min(100,100*n/m)+'%"></i></div>'
const options=(values,labels,sel)=>values.map((v,i)=>'<option value="'+v+'" '+(sel==v?'selected':'')+'>'+labels[i]+'</option>').join('')
function stats(r){return '<div class="stats">'+[[km(r),'公里'],[races(r).length,'完赛'],[best(full(r)),'全马 PB'],[nCards()+'/64','闪卡']].map(([n,t])=>'<div><strong>'+n+'</strong><small>'+t+'</small></div>').join('')+'</div>'}
function home(){
 let all=example?demo:runs(),years=[...new Set([year,...all.map(o=>+o.date.slice(0,4))])].sort((a,b)=>b-a)
 let r=all.filter(a=>(!focusYear||+a.date.slice(0,4)===focusYear)&&(!distance||+a.km===distance)),race=races(r),towns=unique(race)
 main.innerHTML='<div class="board"><div class="intro"><label>RUNNER PASSPORT　/　'+(example?'示例路线':esc(read('mvRunner','MOTIONVITA')))+'</label><h1>城市足迹</h1><div class="digit">'+String(towns.length).padStart(2,'0')+'<span> 座城市</span></div><p>'+(example?'预览模式 · 不计入个人记录':towns.length?'最近完赛　'+esc(race.at(-1).city)+' · '+race.at(-1).date:'记录一场完赛，点亮你的第一座城。')+'</p><div class="actions">'+btn('race','＋ 记录完赛','','primary')+btn('demo',example?'返回我的足迹':'预览路线')+'</div></div><div class="map"><div class="tool"><select id="scope" aria-label="年份">'+options([0,...years],['全部年份',...years],focusYear)+'</select><select id="distance" aria-label="距离">'+options([0,42.195,21.0975],['全部距离','全马','半马'],distance)+'</select></div><div id="geo"></div><small>●  已完赛　 ○  待点亮　 ·　城市连线示意</small></div></div>'+stats(r)
 +'<div class="chips">'+towns.map(t=>btn('city','✦ '+esc(t),t)).join('')+'</div><div class="twins"><div class="promo"><label>BLIND BOX　/　01</label><h2>赛道补给盲盒</h2><p>拆盒 · 撕包 · 收藏四档闪卡</p><a class="primary" href="#draw">去拆盲盒　↗</a><img src="p-berry.webp" alt=""><img src="cards-race.png" alt=""></div><div class="panel"><label>NEXT RACE　/　下一场</label><h2>'+esc(db.goal?.city||'设定比赛目标')+'</h2><p>'+(db.goal?esc(db.goal.date+' · 全马 '+db.goal.time):'选好城市和目标成绩，查看适配的补给包。')+'</p>'+btn('goal',db.goal?'修改目标':'设置目标')+(db.goal?btn('package','查看补给包',db.goal.time<'04:00'?0:1):'')+'</div></div><h2>最近入藏</h2><div class="recent"></div><small>海岸线数据 © Natural Earth · 城市位置为近似示意</small>'
 atlas($('#geo'),race,t=>city(t,race));$('#scope').onchange=e=>{focusYear=+e.target.value;home()};$('#distance').onchange=e=>{distance=+e.target.value;home()}
 let shown=new Set();for(let h of db.history){let k=h.id*4+h.g;if(shown.has(k))continue;shown.add(k);$('.recent').append(card(h.id,h.g));if(shown.size===5)break}
 if(!shown.size)$('.recent').innerHTML='<a href="#draw">还没有卡片，开启第一盒 →</a>'
}
function city(t,r=races(example?demo:runs())){let a=r.filter(o=>o.city===t);popup('<label>CITY PASSPORT</label><h2>'+esc(t)+'</h2>'+(a.length?'<div class="stamp">✦　'+esc(t)+'　/　'+a.length+' 场完赛</div>'+a.map(o=>row(o.date+' · '+o.km+' km',o.clock)).join('')+(example?'':btn('stamp','导出城市纪念卡',t,'primary')):'<p>还没有这里的完赛记录。</p>')+btn('race','记录完赛',t))}
function goal(){popup('<h2>下一场全马</h2><form id="target"><label>城市<input name="city" maxlength=18 required></label><label>比赛日期<input type=date name="date" required></label><label>目标用时（时:分）<input type=time name="time" required value="03:30"></label><button class="primary">保存目标</button></form>');$('#target').onsubmit=e=>{e.preventDefault();db.goal=Object.fromEntries(new FormData(e.target));save();sheet.close();home()}}
function draw(){
 let single=location.hash==='#products'
 main.innerHTML=lead('MOTIONVITA　/　DROP 01','拆盲盒',btn('rules','抽卡规则'))+'<div class="chips"><a class="'+(!single?'active':'')+'" href="#draw">套餐卡包</a><a class="'+(single?'active':'')+'" href="#products">单品盲盒</a></div><p>模拟体验 · 不扣款、不发货。每个卡位独立抽取，商品不随等级变化。</p>'
 if(single){
 main.innerHTML+='<div class="goods">'+[27,...products.filter(k=>k<24)].map(k=>btn('choose','<img src="'+photo(k)+'"><b>'+name(k)+'</b><small>'+cost(k)+'</small>',k)).join('')+'</div>';return
 }
 let k=24+pack
 main.innerHTML+='<div class="bundle"><div class="sachet"></div><div><label>5 张产品卡　+　1 张套餐限定卡</label><h2>'+name(k)+'</h2>'+items(k).map(([s,q])=>row(name(s),cost(s)+' × '+q)).join('')+'<h2>'+cost(k)+'</h2>'+btn('buy','模拟购买并拆盒　↗',k,'primary')+'</div></div><div class="chips">'+packs.map((p,i)=>btn('package',p[0],i,pack===i?'active':'')).join('')+'</div>'
 let node=$('.sachet');img.decode().then(()=>{for(let j of [2,1,0]){let i=(j+pack)%3,b=document.createElement('button');b.className='pos'+j;b.ariaLabel=name(i+24);b.onclick=()=>{if(!j)buy(k);else{pack=i;draw()}};b.append(skinFor(24+i,img));node.append(b)}})
}
function choose(k){
 const id=idOf(k),m=meta(id)
 popup('<div class="pick"><img src="'+photo(k)+'"><div><label>'+m[2]+'</label><h2>'+name(k)+'</h2><p>'+m[3]+' · '+m[7]+'</p><b>'+m[4]+'　'+m[5]+'</b><p>'+cost(k)+'</p></div></div>'+(k===27?'<details><summary>30 g × 20 支 · 查看正反面与背标</summary><p>每支碳水按背标 62.4 g/100 g 折算。零售价待公布。</p>'+['race','reverse','case','caseback'].map(t=>'<a href="cards-'+t+'.png" target="_blank"><img width="24%" src="cards-'+t+'.png"></a>').join('')+'</details>':'')+'<p>'+(k>=12&&k<24?'拆盒后撕卡包，获得两张同款随机等级卡。':'拆盒后获得一张随机等级卡。')+'</p>'+btn('buy',k===27?'免费拆盒':'模拟购买并拆盒',k,'primary'))
}
function album(){
 main.innerHTML=lead('COLLECTION　/　'+nCards()+' OF 64','我的闪卡',btn('rules',db.points+' 积分 · 规则'))+bar(nCards(),64)+'<div class="chips">'+['全部',...grades].map((s,i)=>btn('filter',s,i-1,grade===i-1?'active':'')).join('')+btn('only','仅看已得','',only?'active':'')+btn('history','获取记录')+'<a href="#sets">补给套牌 ↗</a></div><div id="shelves"></div>'
 for(let id=0;id<16;id++){
 let part=document.createElement('section');part.className='shelf';let n=grades.filter((_,g)=>db.cards[id*4+g]).length
 part.innerHTML='<h3>'+titles[id]+'　<small>'+(n===4?'✦ 已典藏':n+'/4')+'</small></h3><div class="slots"></div>'
 let line=part.lastChild
 grades.forEach((t,g)=>{let idx=id*4+g,q=db.cards[idx];if(grade>=0&&grade!==g||only&&!q)return
 let slot=document.createElement('div')
 if(q){let h=db.history.find(o=>o.id===id&&o.g===g),el=card(id,g);el.addEventListener('click',()=>{let p=document.querySelector('.prize p');if(p&&h)p.textContent+=' · '+new Date(h.date).toLocaleDateString()+' · '+h.from});slot.append(el)}
 else slot.innerHTML=btn('unlock','<img src="'+photo(id>=13?0:key(id))+'"><span>＋</span>',idx,'locked g'+g)
 slot.insertAdjacentHTML('beforeend','<small>'+t+'　'+(q?'× '+q:'未获得')+'</small>');line.append(slot)})
 if(line.children.length)$('#shelves').append(part)
 }
 if(!$('#shelves').children.length)$('#shelves').innerHTML='<p>还没有符合条件的卡。<a href="#draw">去拆一盒 ↗</a></p>'
}
function unlock(i){let id=Math.floor(i/4),g=i%4;popup('<h2>'+titles[id]+' · '+grades[g]+'</h2><p>本款在四个等级中随机出现。也可以用重复卡积分兑换本版本。</p>'+btn('go','去拆盒',id,'primary')+btn('redeem','兑换 · '+fees[g]+' 分',i)+'<p>当前积分 '+db.points+'</p>')}
function challenge(){
 const list=runs(),total=km(list.filter(o=>+o.date.slice(0,4)===year)),n=full(list).length,months=Array.from({length:12},(_,i)=>km(list.filter(o=>o.date.startsWith(year+'-'+String(i+1).padStart(2,'0')))))
 main.innerHTML=lead('MILESTONES　/　'+year,'跑者挑战',btn('train','＋ 记训练'))+'<div class="panel"><label>年度跑量 · KM</label><h1>'+total+'</h1><div class="months">'+months.map((v,i)=>'<div><small>'+(v||'')+'</small><i style="height:'+Math.max(2,v/Math.max(1,...months)*105)+'px"></i>'+(i+1)+'月</div>').join('')+'</div></div>'+[[total,[100,500,1000,1500,2000,3000,5000],'年度里程','km'],[n,[1,5,10,21,42,50,100],'百马计划','场全马']].map(([v,goals,t,u])=>'<h2>'+t+'</h2><p>'+(goals.find(a=>a>v)?'距离下一枚奖章还有 '+ +(goals.find(a=>a>v)-v).toFixed(2)+' '+u:'全部达成')+'</p><div class="medals">'+goals.map(m=>'<div class="'+(v>=m?'won':'')+'"><i>'+m+'</i>'+u+'</div>').join('')+'</div>').join('')+'<h2 id="sets">运动补给套牌</h2><p>抽到任一等级即可点亮对应产品。集齐后可在成绩卡上佩戴徽章。</p><div class="sets">'+kits.map(([n,ids])=>'<article class="panel"><label>'+(complete(ids)?'✦ 已解锁':ids.filter(has).length+' / '+ids.length)+'</label><h3>'+n+'</h3>'+bar(ids.filter(has).length,ids.length)+ids.map(i=>btn('go',(has(i)?'✓ ':'○ ')+titles[i],i,has(i)?'done':'')).join('')+'</article>').join('')+'</div>'
 if(location.hash==='#sets')$('#sets').scrollIntoView()
}
function me(){
 let list=runs().reverse()
 main.innerHTML=lead('MY RECORDS','我的跑步生涯',btn('report','年度报告'))+stats(list)+'<div class="chips">'+btn('race','＋ 记录完赛','','primary')+btn('train','记训练')+btn('export','导出记录')+btn('import','导入记录')+'</div><p>数据仅保存在此浏览器。换设备或换网址前，请先导出备份。</p>'+list.map((r,i)=>'<article class="row"><span>'+esc(r.city)+' · '+(r.training?'训练':esc(r.event||'完赛'))+'<small>'+esc(r.date)+'　'+Number(r.km)+' km　'+esc(r.clock)+'</small></span><div>'+btn('review','纪念卡',i)+btn('remove','删除',i)+'</div></article>').join('')+'<p>成绩由本人填写。产品信息以实际包装为准。</p><a href="https://dragonlo97.github.io/motionvita-commerce-dashboard/motionvita-fuel-bar/diy.html">线上产品手册 ↗</a>'
}
function backup(){let a=document.createElement('a');a.download='MotionVita-'+Date.now()+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({v:2,runs:runs(),db})],{type:'application/json'}));a.click()}
function restore(){let file=document.createElement('input');file.type='file';file.accept='.json';file.onchange=async()=>{try{
 let x=JSON.parse(await file.files[0].text());if(!Array.isArray(x.runs)||!x.runs.every(r=>typeof r.city==='string'&&typeof r.date==='string'&&/^[0-9-]*$/.test(r.date)&&typeof r.clock==='string'&&/^[0-9:]*$/.test(r.clock)&&Number.isFinite(Number(r.km))&&+r.km>0&&+r.sec>0&&(!r.xy||Array.isArray(r.xy)&&r.xy.length===2&&r.xy.every(Number.isFinite))))throw Error()
 if(x.v===2&&x.db&&Object.keys(x.db.cards).every(i=>Number.isInteger(+i)&&i>=0&&i<64&&Number.isInteger(x.db.cards[i]))&&x.db.history.every(h=>Number.isInteger(h.id)&&h.id>=0&&h.id<16&&Number.isInteger(h.g)&&h.g>=0&&h.g<4)){
 for(let [i,v] of Object.entries(x.db.cards))db.cards[i]=Math.max(db.cards[i]||0,v)
 for(let h of x.db.history)if(!db.history.some(o=>o.id===h.id&&o.g===h.g&&h.date===o.date))db.history.push(h)
 db.history.sort((a,b)=>b.date-a.date);db.points=Math.max(db.points,+x.db.points||0);db.goal??=x.db.goal
 }else if(x.v===1)migrate(x.album,x.foil);else throw Error()
 let list=runs();for(let r of x.runs)if(!list.some(o=>o.runner===r.runner&&o.city===r.city&&o.date===r.date&&o.sec===r.sec&&+o.km===+r.km))list.push(r)
 write('mvRuns',list);save();me();alert('记录已合并，同款卡和积分保留较高值。')
 }catch{alert('未能读取备份，请选择本应用导出的 JSON 文件。')}};file.click()}
function route(){
 sheet.close();let v=location.hash.slice(1)||'home',i=v==='products'?1:v==='sets'?3:Math.max(0,tab.indexOf(v));document.querySelectorAll('nav a').forEach((el,j)=>el.classList.toggle('current',j===i));scrollTo(0,0);[home,draw,album,challenge,me][i]()
}
onhashchange=route;onpageshow=e=>{if(e.persisted)location.reload()}
function entry(training,r){recordForm(popup,training,r,()=>{example=false;focusYear=distance=0;route()})}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');if(!b)return;let {act,v}=b.dataset,n=+v
 const go=i=>{sheet.close();if(i>12){pack=i-13;location.hash='draw';draw()}else choose(key(i))}
 const actions={
 close:()=>sheet.close(),demo:()=>{example=!example;focusYear=distance=0;home()},city:()=>city(v),stamp:()=>cityPoster(popup,v,races(runs()).filter(o=>o.city===v)),goal,package:()=>go(n+13),choose:()=>choose(n),buy:()=>buy(n),filter:()=>{grade=n;album()},only:()=>{only=!only;album()},unlock:()=>unlock(n),go:()=>go(n),redeem:()=>{let id=Math.floor(n/4),g=n%4;if(db.points<fees[g])return alert('积分还差 '+(fees[g]-db.points)+' 分');redeem(id,g);sheet.close();album();inspect(id,g,'积分兑换',true)},
 history:()=>popup('<h2>获取记录</h2>'+db.history.map(h=>row(titles[h.id]+' · '+grades[h.g]+'<small>'+esc(h.from)+' · '+new Date(h.date).toLocaleDateString()+'</small>',h.fresh?'首次':'重复')).join('')),
 rules:()=>popup('<h2>四档闪卡</h2><p>每个卡位独立随机。每次拆盒保存结果，重看不重复领取。13 款单品和 3 款套餐各有四个版本。</p>'+grades.map((g,i)=>row(g,[65,25,8,2][i]+'%　兑换 '+fees[i]+' 分')).join('')+'<p>单品一张，盒装两张同款，套餐五张产品卡和一张限定卡。重复版本每张获得 1 分，可以在收藏馆兑换缺少的版本。仅模拟体验。</p>'),
 race:()=>entry(false,v?{city:v}:null),train:()=>entry(true),review:()=>{let r=runs().reverse()[n];entry(r.training,r)},remove:()=>{if(confirm('删除此条记录并更新城市足迹？')){let a=runs().reverse();a.splice(n,1);write('mvRuns',a);me()}},report:()=>report(popup,runs()),export:backup,import:restore
 };actions[act]?.()
})
route()
