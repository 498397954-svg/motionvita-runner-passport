import {db,grades,products,key,photo,name,cost,kits,complete,has,idOf,items,buy,unit,cash,price,combo,packs,read,write,fees,redeem,save,migrate,titles} from './core.js?v=261229b'
import {card,inspect,meta} from './flash.js?v=261229b'
import {skinFor} from './skin.js?v=261229b'
import {atlas,cities} from './geo.js'
import {recordForm,report,cityPoster} from './run.js?v=261229b'
const $=s=>document.querySelector(s),main=$('main'),sheet=$('#sheet'),img=$('header img')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const tab=['home','draw','album','challenge','me'],nav=['足迹','拆盲盒','收藏馆','挑战','我的']
const symbols=['M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17','M2 8l10-5 10 5v10l-10 5-10-5zM2 8l10 5 10-5M12 13v10M7 5.5l10 5','M8 4h13v17H8zM4 6v13M1 9v7M12 12h5M14.5 9.5v5','M6 3h12v7a6 6 0 0 1-12 0zM6 5H2q0 7 4 7M18 5h4q0 7-4 7M12 16v5M7 21h10','M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 22a9 8 0 0 1 18 0']
tab.push('hall');nav.push('荣誉馆');symbols.push('M3 3h18v18H3zM7 4l5 8 5-8M9 15a3 3 0 1 0 6 0a3 3 0 1 0-6 0');$('nav').innerHTML=tab.map((k,i)=>'<a href="#'+k+'"><svg viewBox="0 0 24 24"><path d="'+symbols[i]+'"/></svg>'+nav[i]+'</a>').join('')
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
 +'<div class="chips">'+towns.map(t=>btn('city','✦ '+esc(t),t)).join('')+'</div><div class="twins"><div class="promo"><label>BLIND BOX　/　01</label><h2>赛道补给盲盒</h2><p>拆盒 · 撕包 · 收藏四档闪卡</p><a class="primary" href="#draw">去拆盲盒　↗</a><img src="p-berry.webp" alt=""><img src="cards-race.png" alt=""></div><div class="panel"><label>NEXT RACE　/　下一场</label><h2>'+esc(db.goal?.city||'设定比赛目标')+'</h2><p>'+(db.goal?esc(db.goal.date+' · 全马 '+db.goal.time):'选好城市和目标成绩，记录自己的备赛计划。')+'</p>'+btn('goal',db.goal?'修改目标':'设置目标')+(db.goal?btn('package','进入随机盲盒',db.goal.time<'04:00'?0:1):'')+'</div></div><h2>最近入藏</h2><div class="recent"></div><small>海岸线数据 © Natural Earth · 城市位置为近似示意</small>'
 main.insertAdjacentHTML('afterbegin','<div class="chips"><a href="#hall">查看号码布、奖牌和纪念框 ↗</a></div>');atlas($('#geo'),race,t=>city(t,race));$('#scope').onchange=e=>{focusYear=+e.target.value;home()};$('#distance').onchange=e=>{distance=+e.target.value;home()}
 let shown=new Set();for(let h of db.history){let k=h.id*4+h.g;if(shown.has(k))continue;shown.add(k);$('.recent').append(card(h.id,h.g));if(shown.size===5)break}
 if(!shown.size)$('.recent').innerHTML='<a href="#draw">还没有卡片，开启第一盒 →</a>'
}
function city(t,r=races(example?demo:runs())){let a=r.filter(o=>o.city===t);popup('<label>CITY PASSPORT</label><h2>'+esc(t)+'</h2>'+(a.length?'<div class="stamp">✦　'+esc(t)+'　/　'+a.length+' 场完赛</div>'+a.map(o=>row(esc(o.date+' · '+o.km+' km'),esc(o.clock))).join('')+(example?'':btn('frameCity','查看赛事框',t)+btn('stamp','导出城市纪念卡',t,'primary')):'<p>还没有这里的完赛记录。</p>')+btn('race','记录完赛',t))}
function goal(){popup('<h2>下一场全马</h2><form id="target"><label>城市<input name="city" maxlength=18 required></label><label>比赛日期<input type=date name="date" required></label><label>目标用时（时:分）<input type=time name="time" required value="03:30"></label><button class="primary">保存目标</button></form>');$('#target').onsubmit=e=>{e.preventDefault();db.goal=Object.fromEntries(new FormData(e.target));save();sheet.close();home()}}
import {paint} from './frame.js?v=261229b'
import {levels,feesBox,odds,pools,openTier,describe,valueOfBox,towns} from './core.js?v=261229b'
let tier=0
const tickets=()=>Object.entries(db.tickets||{}).reverse().filter(([id,t])=>/^[\da-f-]{36}$/.test(id)&&Number.isInteger(t.t)&&pools[t.t]?.some(a=>a.slice(1).join()==t.ks?.join()))
function explain(t=tier){
 popup('<label>模拟体验　/　不扣款、不发货</label><h2>'+levels[t]+'盲盒 · '+cash(feesBox[t])+'</h2><p>以下每行是一份可能抽中的补给。价值按手册零售价相加。</p>'+pools[t].map(([w,...ks])=>row(describe(ks)+'<small>'+cash(valueOfBox(ks))+'</small>',w+'%')).join('')+'<h2>每张卡独立抽取</h2>'+grades.map((a,j)=>row(a+' · 兑换需 '+fees[j]+' 分',odds[t][j]+'%')).join('')+'<p>单品 1 张，盒装或桶装 2 张，独立套餐 6 张。混合包每款 1 张。重复一次积 1 分。另有 25% 概率为首张卡附上随机城市印记，15% 概率附送一种相框装饰，各城市及各装饰分别等概率。记录完赛另得一张该城市当年纪念卡，仅供装框，不计入抽卡积分。</p>')
}
function draw(){
 let t=tier,values=pools[t].map(a=>valueOfBox(a.slice(1)))
 main.innerHTML=lead('MOTIONVITA　/　MYSTERY DROP','随机补给盲盒','<button id="pool">奖池与概率</button>')+'<div class="atelier" style="--tone:'+['#eb476a','#358de3','#d99436','#9467f5'][t]+'"><div class="stage"><div class="cube"><img src="0.webp"><strong>0'+(t+1)+'</strong><b>RACE　/　SUPPLY</b><small>✦　MOTIONVITA　 ·　 42.195</small></div></div><section><label>SELECT YOUR BOX　 /　 0'+(t+1)+'</label><h2>'+levels[t]+'盲盒</h2><div class="tiers">'+levels.map((l,i)=>'<button class="'+(i===t?'active':'')+'">'+l+'<br><b>'+cash(feesBox[i])+'</b></button>').join('')+'</div><h3>补给价值　'+cash(Math.min(...values))+' – '+cash(Math.max(...values))+'</h3><p>先拆盒看补给，再揭晓闪卡。混合包、盒装和套餐还要撕开卡包。</p><div class="chance">'+grades.map((a,i)=>'<span>'+a+'<br><b>'+odds[t][i]+'%</b></span>').join('')+'</div><button id="startBox" class="primary">'+cash(feesBox[t])+'　模拟购买并拆盒　↗</button><p>仅体验，不扣款、不发货。另有机会获得城市限定卡和相框装饰。</p></section></div><h2>开盒记录</h2>'+ (tickets().map(([id,a])=>row(levels[a.t]+' · '+new Date(a.date).toLocaleDateString()+'<small>'+(a.done?describe(a.ks)+'　'+cash(valueOfBox(a.ks))+' '+esc(a.city)+' '+esc(a.trim):'尚未揭晓')+'</small>',a.done?'<a href="#hall">去装框 ↗</a>':'<a href="single.html?v=261229b&draw='+id+'">继续拆盒 →</a>')).join('')||'<p>第一次拆盒后，你的补给和城市印记会保存在这里。</p>')
 $('.tiers').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{tier=i;draw()});$('#pool').onclick=()=>explain();$('#startBox').onclick=e=>{e.target.disabled=true;openTier(t)}
}
let selected=0,preview=false
function hall(){
 let list=races(runs()).reverse(),sample=preview||!list.length
 if(!list[selected])selected=0
 let r=sample?{city:'厦门',runner:'示例跑者',bib:'A 0527',date:'2026-01-11',km:42.195,clock:'03:18:26',sec:11906,event:'环岛路 · 全程马拉松'}:list[selected]
 if(!db.pass){db.pass=String(Math.floor(Math.random()*1e6)).padStart(6,'0');save()}
 let awards=tickets().map(a=>a[1]).filter(a=>a.done),trims=[...new Set(awards.map(a=>a.trim).filter(Boolean))],owned=Object.keys(db.cards).map(Number).filter(k=>k>=0&&k<64),citiesWon=unique(list)
 let pb=o=>list.some(a=>a.runner===o.runner&&a.date<o.date&&+a.km===+o.km)&&list.filter(a=>a.runner===o.runner&&a.date<o.date&&+a.km===+o.km).every(a=>a.sec>o.sec)
 let n=full(list).length,quad=titles.some((_,i)=>grades.every((_,j)=>db.cards[4*i+j])),unlocked=[true,n>0,list.some(pb),quad],frames=['胡桃木','石墨黑','香槟金','水晶棱彩'],requirements=['','全马完赛','刷新 PB','集齐同款四色']
 let choices=[...awards.filter(a=>a.city&&owned.includes(a.idx)).map(a=>[a.idx,a.city]),...owned.map(k=>[k,''])];choices=choices.filter((v,i)=>choices.findIndex(a=>a.join()==v.join())===i)
 if(sample&&!choices.length)choices.push([3,'厦门'])
 if(!sample){let sig=Array.from(r.city+r.date.slice(0,4)).reduce((a,v)=>a+v.codePointAt(0),0);choices.push([4*([0,1,2,3,4,5,6,7,8,9,10,11,12][sig%13]),r.city+' '+r.date.slice(0,4)+'完赛'])}
 let config=sample?{}:r.display||{},f=unlocked[config.f]?config.f:0,slot=config.card?Math.max(0,choices.findIndex(v=>v.join()===config.card)):sample?0:choices.length-1,trim=config.trim||'',back=false
 let bib=()=>({...r,bib:r.bib||'MV '+db.pass})
 main.innerHTML=lead('MOTIONVITA　 /　 RUNNER CLUB','跑者荣誉馆',btn('race','＋ 记录完赛','','primary'))+'<div class="gallery"><section class="exhibit"><canvas id="frame"></canvas><small>移动光影　·　点奖牌查看正反面</small></section><section class="controls"><label>'+(sample?'厦门样板　/　不计入个人记录':'个人完赛　/　'+esc(r.date))+'</label><h2>'+esc(r.city)+' · '+esc(r.runner)+'</h2><select id="which">'+list.map((a,i)=>'<option value="'+i+'" '+(!sample&&selected===i?'selected':'')+'>'+esc(a.date+'　'+a.city+'　'+a.clock)+'</option>').join('')+'<option value="-1" '+(sample?'selected':'')+'>厦门样板 · 试装全部材质</option></select><div class="chips"><button id="identity">号码布 MV '+esc(db.pass)+'</button><button id="coin">旋转奖牌 ↻</button></div><h3>选择展示框</h3><div class="tiers">'+frames.map((a,i)=>'<button '+(!sample&&!unlocked[i]?'disabled':'')+'>'+a+(!sample&&!unlocked[i]?'<small>'+requirements[i]+'</small>':'')+'</button>').join('')+'</div><h3>放入补给卡</h3><select id="slot">'+(choices.map(([k,t],i)=>'<option value="'+i+'" '+(i===slot?'selected':'')+'>'+esc(t?t+'限定 · ':'')+titles[k>>2]+' · '+grades[k%4]+'</option>').join('')||'<option>尚未集卡</option>')+'</select><details id="moreFuel"><summary>记录沿途补给</summary></details><select id="trim"><option value="">原装织带与铭牌</option>'+ (sample?['极光织带','银翼框角','鎏金铭牌']:trims).map(a=>'<option '+(a===trim?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select><div class="chips"><button id="apply">保存搭配</button><small id="applied"></small></div><div class="chips"><a href="#draw">去拆盲盒 ↗</a><button id="frameSave" class="primary">保存纪念框 ↓</button></div><p>'+(sample?'样板可自由试装。记录完赛后即可保存自己的搭配。':'更换搭配自动保存到本机。未上传照片时使用赛事配图。')+'</p><select id="format"><option>3:4 · 收藏画框</option><option>1:1 · 朋友圈</option><option>9:16 · 手机壁纸</option><option>A4 · 打印</option></select></section></div><h2>城市纪念章　'+citiesWon.length+'</h2><div id="stamps"></div><h2>生涯成就</h2><div class="wall">'+[['初次半马',list.some(o=>+o.km===21.0975||+o.km===21.1)],['首马',n],... [4,3.5,3].map(h=>['跑进 '+h+' 小时',full(list).some(o=>o.sec<h*3600)]),['十马',n>=10],['百马',n>=100],['十城',citiesWon.length>=10],['四季',new Set(list.map(a=>Math.floor((+a.date.slice(5,7)-1)/3))).size===4],['刷新 PB',list.some(pb)],['京沪双城',['北京','上海'].every(x=>citiesWon.includes(x))],['四色收藏',quad]].map(([a,ok])=>'<div class="'+(ok?'lit':'')+'">'+(ok?'✦ ':'○ ')+a+'</div>').join('')+'</div><h2>我的赛事补给</h2><div id="journey"></div><div class="chips">'+btn('book','年度纪念册')+'<a href="#home">查看足迹 →</a></div>'
 let fuels=new Set(Array.isArray(config.fuels)?config.fuels:[])
 for(let j of owned){let el=document.createElement('button');el.textContent=titles[j>>2]+' · '+grades[j%4];el.classList.toggle('active',fuels.has(j));el.onclick=()=>{if(fuels.has(j))fuels.delete(j);else fuels.add(j);el.classList.toggle('active',fuels.has(j));render(true);journey()};$('#moreFuel').append(el)}
 if(!owned.length)$('#moreFuel').insertAdjacentHTML('beforeend','<p>拆盲盒收集产品卡后，可多选本场使用的补给。</p>')
 const canvas=$('#frame'),buttons=Array.from($('.tiers').children)
 async function render(saveIt=false){
 let [k,city]=choices[slot]||[-1,''];buttons.forEach((b,i)=>b.classList.toggle('active',i===f))
 if(saveIt&&!sample){r.display={card:[k,city].join(),trim,f,fuels:[...fuels]};write('mvRuns',runs().map(a=>a.date===r.date&&a.runner===r.runner&&a.city===r.city&&a.sec===r.sec&&+a.km===+r.km?r:a))}
 $('#applied').textContent=sample?'样板预览':r.display?'已保存搭配':'当前仅预览，点击保存搭配';$('#frameSave').disabled=true;await paint(canvas,bib(),f,k,trim,back,sample,city);if(canvas.isConnected)$('#frameSave').disabled=false
 }
 buttons.forEach((b,i)=>b.onclick=()=>{f=i;render(true)})
 $('#apply').hidden=sample;$('#apply').onclick=()=>{render(true);hall()};$('#which').onchange=e=>{selected=+e.target.value;preview=selected<0;hall()}
 $('#slot').onchange=e=>{slot=e.target.selectedIndex;render(true);journey()}
 $('#trim').onchange=e=>{trim=e.target.value;render(true)}
 $('#identity').onclick=()=>{popup('<h2>个人号码布</h2><p>没有填写参赛号码时，纪念框使用本机专属编号。</p><form id="pass"><input required maxlength="8" pattern="[a-zA-Z0-9]{1,8}" value="'+esc(db.pass)+'"><button>保存编号</button></form>');$('#pass').onsubmit=e=>{e.preventDefault();db.pass=$('#pass input').value.toUpperCase();save();sheet.close();hall()}}
 $('#coin').onclick=canvas.onclick=()=>{popup('<canvas id="gold"></canvas><button id="turn">翻转奖牌 ↻</button>');let el=$('#gold'),spin=()=>{back=!back;el.animate([{transform:'rotateY(90deg)'},{transform:'rotateY(0)'}],450);paint(el,bib(),f,-1,trim,back,sample,'',true)};back=true;spin();el.onclick=$('#turn').onclick=spin}
 canvas.onpointermove=e=>{let rect=canvas.getBoundingClientRect();canvas.style.transform='perspective(950px) rotateY('+((e.clientX-rect.left)/rect.width-.5)*10+'deg)';canvas.parentNode.style.setProperty('--shine',(e.clientX-rect.left)/rect.width*100+'%')};canvas.onpointerleave=()=>canvas.style.transform=''
 $('#frameSave').onclick=()=>{let d=document.createElement('canvas'),[w,h]=[[1500,2000],[2000,2000],[1440,2560],[2480,3508]][$('#format').selectedIndex];d.width=w;d.height=h;let c=d.getContext('2d'),z=Math.min(w/1500,h/2000);c.fillStyle='#12151c';c.fillRect(0,0,w,h);c.drawImage(canvas,(w-z*1500)/2,(h-z*2000)/2,z*1500,z*2000);popup('<h2>纪念框已生成</h2><p>'+w+' × '+h+' px · 手机可长按图片保存</p><img id="printImg" style="display:block;width:100%;max-height:55vh;object-fit:contain;margin-bottom:18px"><a class="primary" id="savePng">下载高清 PNG ↓</a>');let a=$('#savePng');a.download=r.city+'-'+r.date+'.png';a.href=$('#printImg').src=d.toDataURL('image/png')}
 for(let city of new Set([...citiesWon,...towns])){let b=document.createElement('button'),got=citiesWon.includes(city),stamp=awards.find(a=>a.city===city);b.className=got?'lit':'';b.textContent=city+' · '+(got?'已完赛':stamp?'期待出发':'待点亮');b.onclick=()=>{if(got){selected=list.findIndex(a=>a.city===city);preview=false;hall();scrollTo(0,0)}else if(stamp)inspect(stamp.idx>>2,stamp.idx%4,city+'限定');else entry(false,{city})};$('#stamps').append(b)}
 function journey(){$('#journey').innerHTML='';for(let k of new Set([...owned,...list.map(o=>parseInt(o.display?.card)).filter(k=>k>=0&&k<64)])){let a=list.filter(o=>parseInt(o.display?.card)===k||o.display?.fuels?.includes?.(k));if(a.length)$('#journey').innerHTML+=row(titles[k>>2]+' · '+grades[k%4],a.length+' 场 / '+km(a)+' km / '+a.filter(pb).length+' 次 PB')}
 if(!$('#journey').children.length)$('#journey').textContent='将补给卡放入个人赛事框后，这里会统计陪伴场次、公里和 PB。'};journey()
 render()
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
 db.history.sort((a,b)=>b.date-a.date);db.points=Math.max(db.points,+x.db.points||0);db.goal??=x.db.goal;if(/^[a-z0-9]{1,8}$/i.test(x.db.pass||''))db.pass=x.db.pass;db.tickets={...x.db.tickets,...db.tickets};db.orders={...x.db.orders,...db.orders}
 }else if(x.v===1)migrate(x.album,x.foil);else throw Error()
 let list=runs();for(let r of x.runs)if(!list.some(o=>o.runner===r.runner&&o.city===r.city&&o.date===r.date&&o.sec===r.sec&&+o.km===+r.km))list.push(r)
 write('mvRuns',list);save();me();alert('记录已合并，同款卡和积分保留较高值。')
 }catch{alert('未能读取备份，请选择本应用导出的 JSON 文件。')}};file.click()}
function route(){
 sheet.close();let v=location.hash.slice(1)||'hall',i=v==='products'?1:v==='sets'?3:Math.max(0,tab.indexOf(v));document.querySelectorAll('nav a').forEach((el,j)=>el.classList.toggle('current',j===i));scrollTo(0,0);[home,draw,album,challenge,me,hall][i]()
}
onhashchange=route;onpageshow=e=>{if(e.persisted)location.reload()}
function entry(training,r){recordForm(popup,training,r,()=>{example=preview=false;selected=focusYear=distance=0;route()})}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');if(!b)return;let {act,v}=b.dataset,n=+v
 const go=i=>{sheet.close();location.hash='draw';draw()}
 const actions={book,frameCity:()=>{selected=races(runs()).reverse().findIndex(a=>a.city===v);preview=false;sheet.close();location.hash='hall'},
 close:()=>sheet.close(),demo:()=>{example=!example;focusYear=distance=0;home()},city:()=>city(v),stamp:()=>cityPoster(popup,v,races(runs()).filter(o=>o.city===v)),goal,package:()=>go(n+13),filter:()=>{grade=n;album()},only:()=>{only=!only;album()},unlock:()=>unlock(n),go:()=>go(n),redeem:()=>{let id=Math.floor(n/4),g=n%4;if(db.points<fees[g])return alert('积分还差 '+(fees[g]-db.points)+' 分');redeem(id,g);sheet.close();album();inspect(id,g,'积分兑换',true)},
 history:()=>popup('<h2>获取记录</h2>'+db.history.map(h=>row(titles[h.id]+' · '+grades[h.g]+'<small>'+esc(h.from)+' · '+new Date(h.date).toLocaleDateString()+'</small>',h.fresh?'首次':'重复')).join('')),
 rules:()=>explain(),
 race:()=>entry(false,v?{city:v}:null),train:()=>entry(true),review:()=>{let r=runs().reverse()[n];entry(r.training,r)},remove:()=>{if(confirm('删除此条记录并更新城市足迹？')){let a=runs().reverse();a.splice(n,1);write('mvRuns',a);me()}},report:()=>report(popup,runs()),export:backup,import:restore
 };actions[act]?.()
})
route()
function book(){
 const all=races(runs()),years=[...new Set([year,...all.map(a=>+a.date.slice(0,4))])].sort((a,b)=>b-a)
 popup('<label>FINISHER　 /　 YEARBOOK</label><h2>我的年度纪念册</h2><select id="yr">'+options(years,years,years[0])+'</select><div id="page"></div><div class="chips"><button id="prev">← 上一页</button><b id="count"></b><button id="next">下一页 →</button></div>'+btn('report','生成年度海报'))
 let page=0
 function turn(){
 const a=all.filter(r=>r.date.startsWith($('#yr').value)),r=a[page-1],el=$('#page')
 $('#count').textContent=(page+1)+' / '+(a.length+1);$('#prev').disabled=!page;$('#next').disabled=page===a.length
 if(!page){el.innerHTML='<h2>'+unique(a).length+' 座城市　·　'+a.length+' 枚奖牌</h2><h3>完赛 '+km(a)+' km　/　全马 PB '+best(full(a))+'</h3><div id="geo"></div><p>'+(a.length?esc(unique(a).join('　/　')):'暂无完赛记录')+'</p>';atlas(el.querySelector('#geo'),a,city=>{page=a.findIndex(v=>v.city===city)+1;turn()})}
 else{el.innerHTML='<canvas style="display:block;width:100%;max-height:54vh;object-fit:contain;margin-top:10px"></canvas>';let [k,t]=String(r.display?.card||'-1,').split(',');paint(el.firstChild,{...r,bib:r.bib||'MV '+db.pass},r.display?.f||0,+k,r.display?.trim||'',false,false,t)}
 el.animate([{opacity:.35,transform:'perspective(600px) rotateY(-15deg)'},{opacity:1,transform:'none'}],350)
 }
 $('#prev').onclick=()=>{page--;turn()};$('#next').onclick=()=>{page++;turn()};$('#yr').onchange=()=>{page=0;turn()};turn()
}
