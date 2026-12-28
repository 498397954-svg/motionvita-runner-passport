import {names,units,data,cash,packs,src} from './inventory.js'
export {packs,units,cash,data}
export const grades=['基础','稀有','传说','棱彩'],colors=['#e1e1ed','#95caff','#ffd57c','#89faff'],titles=[...names,'赛道能量胶',...packs.map(a=>a[0])],number=n=>String(n+1).padStart(2,'0')
export const products=[...names.keys(),27,14,15,16,17,18,19,21,24,25,26],single=k=>k===27||k<12&&k!==8,combo=k=>k>=24&&k<27,idOf=k=>k===27?12:combo(k)?k-11:k%12,key=i=>i===12?27:i>12?i+11:i
export const price=k=>k===27?null:combo(k)?packs[k-24][3]:units[k%12][k>=12?2:1],unit=k=>combo(k)?'套':k===27?'支':k>=12?'盒':units[k][0],cost=k=>price(k)?cash(price(k))+' / '+unit(k):'新品免费试抽',name=k=>titles[idOf(k)]+ (k!==8&&!single(k)&&!combo(k)?' · 盒装':'')
const boxes={14:'jasmine-ten.svg',15:'beet-box.svg',16:'speed-box.svg',17:'160.webp',18:'race-box.svg',19:'199.webp',21:'183.webp'}
export const photo=k=>k===27?'cards-race.png':boxes[k]?'p-'+boxes[k]:src(k)
export const items=k=>combo(k)?packs[k-24][4]:[[k,1]]
export const params=new URLSearchParams(location.search),sku=Number(params.get('sku')),order=params.get('draw')
export const next=(file,k=sku)=>file+'?sku='+k+'&draw='+encodeURIComponent(order||crypto.randomUUID())
export function buy(k){location.assign('single.html?sku='+k+'&draw='+crypto.randomUUID())}
export const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{alert('本机存储空间不足或未开启，请导出记录。')}}
export const db=read('mvHub2',{cards:{},orders:{},points:0,history:[],imports:[]})
export const save=()=>write('mvHub2',db)
export const kits=[['破三挑战',[0,4,6,9,11,13]],['稳进四小时',[0,4,6,9,11,14]],['冬训计划',[0,1,4,6,9,15]],['山野征途',[2,7,9]],['破风骑士',[1,2,8]],['铁人挑战',[3,12,10]],['力量进阶',[5,8,11]],['赛后恢复',[10,11]]]
export const has=id=>grades.some((_,g)=>!!db.cards[id*4+g]),complete=ids=>ids.every(has)
export const rank=x=>x<.65?0:x<.9?1:x<.98?2:3
function add(id,g,from,qty=1){
 let idx=id*4+g,fresh=!db.cards[idx],date=Date.now()
 db.cards[idx]=(db.cards[idx]||0)+qty;db.points+=qty-(fresh?1:0)
 let rec={id,g,from,date,fresh};db.history.unshift(rec);return rec
}
export function migrate(legacy,foil){
 for(let x of new Set(foil))if(Number.isInteger(x)&&x>=0&&x<28){let id=[0,1,9,6,2,3,12][Math.floor(x/4)];if(!db.cards[id*4+x%4])add(id,x%4,'旧版闪卡')}
 for(let [i,v] of Object.entries(legacy?.cards||{})){
 if(!Number.isInteger(+i)||i<0||i>14||!Number.isInteger(v?.n)||v.n<1)continue
 let id=+i+(i>=12?1:0),n=grades.reduce((s,_,g)=>s+(db.cards[id*4+g]||0),0)
 if(v.n>n)add(id,v.n>=10||id===15?3:price(v.k)>=10000?2:price(v.k)>=2000?1:0,'旧版收藏',v.n-n)
 }
}
if(!db.migrated){migrate(read('motionVault1',{}),read('mvFoil',[]));db.migrated=true;save()}
export function collect(k,token){
 const serial=k+'-'+token;if(db.orders[serial])return db.orders[serial]
 const group=combo(k)?[...items(k),[k,1]]:single(k)?[[k,1]]:[[k,1],[k,1]]
 const results=group.map(([s,q])=>({...add(idOf(s),rank(Math.random()),name(k)),q,s}))
 db.orders[serial]=results;save();return results
}
export const fees=[3,6,12,24]
export function redeem(i,g){if(db.cards[i*4+g]||db.points<fees[g])return;db.points-=fees[g];add(i,g,'积分兑换');save()}
