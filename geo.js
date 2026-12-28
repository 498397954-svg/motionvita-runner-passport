import land from './land.js'
export const cities={北京:[116.4,39.9],上海:[121.47,31.23],厦门:[118.1,24.48],武汉:[114.3,30.6],重庆:[106.55,29.56],呼和浩特:[111.7,40.8],兰州:[103.83,36.06],无锡:[120.3,31.57],西安:[108.94,34.34],广州:[113.26,23.13],深圳:[114.06,22.55],济南:[117,36.65],青岛:[120.38,36.07],大连:[121.62,38.92],天津:[117.2,39.1],成都:[104.06,30.67],长沙:[112.94,28.23],杭州:[120.16,30.25],苏州:[120.59,31.3],南京:[118.8,32.06],合肥:[117.27,31.86],南昌:[115.86,28.68],福州:[119.3,26.08],泉州:[118.67,24.88],石家庄:[114.51,38.04],郑州:[113.63,34.75],太原:[112.55,37.87],哈尔滨:[126.64,45.76],沈阳:[123.43,41.8],长春:[125.32,43.82],银川:[106.23,38.49],昆明:[102.71,25.05],贵阳:[106.63,26.65],南宁:[108.32,22.82],三亚:[109.51,18.25],海口:[110.33,20.04],宁波:[121.55,29.87],温州:[120.7,28],扬州:[119.42,32.39],徐州:[117.28,34.21],常州:[119.97,31.81],绍兴:[120.58,30],南通:[120.89,31.98],包头:[109.84,40.66],鄂尔多斯:[109.78,39.61],西宁:[101.77,36.62],拉萨:[91.13,29.65],乌鲁木齐:[87.62,43.82],香港:[114.17,22.32],澳门:[113.54,22.2],台北:[121.56,25.04],东京:[139.69,35.68],台州:[121.43,28.65],东莞:[113.75,23.02],珠海:[113.57,22.27],桂林:[110.29,25.27],丽江:[100.23,26.86],洛阳:[112.45,34.62],保定:[115.47,38.87],威海:[122.12,37.51],烟台:[121.45,37.46],秦皇岛:[119.6,39.94],唐山:[118.18,39.63],淄博:[118.05,36.81],宜昌:[111.29,30.7],常德:[111.7,29.03],南锡:[6.18,48.69],巴黎:[2.35,48.86],伦敦:[-.12,51.5],柏林:[13.4,52.52],波士顿:[-71.06,42.36],纽约:[-74,40.71],芝加哥:[-87.63,41.88],悉尼:[151.2,-33.87]}
export function atlas(node,records,choose){
const lit=[...new Set(records.map(v=>v.city))],pts=Object.assign({},cities)
for(let r of records)if(r.xy)pts[r.city]=r.xy
let named=lit.filter(t=>pts[t]),geo=named.map(t=>pts[t])
let X=[101,129,...geo.map(p=>p[0])],Y=[21,43,...geo.map(p=>p[1])]
let cx=(Math.min(...X)+Math.max(...X))/2,cy=(Math.min(...Y)+Math.max(...Y))/2,scale=Math.min(770/(Math.max(...X)-Math.min(...X)),425/(Math.max(...Y)-Math.min(...Y)))
let project=([x,y])=>[465+(x-cx)*scale*.87,263-(y-cy)*scale]
let outline=land.filter(poly=>poly.some(p=>{let [x,y]=project(p);return x>-400&&x<1300&&y>-300&&y<800})).map(poly=>'M'+poly.map(p=>project(p).map(Math.round).join(',')).join('L')+'Z').join('')
let svg='<svg viewBox="0 0 930 530" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#8497bb" opacity=".52"/></pattern><pattern id="mesh" width="93" height="53" patternUnits="userSpaceOnUse"><path d="M93 0H0V53" stroke="#8eb5e533" stroke-width=".8" fill="none"/></pattern><radialGradient id="aura"><stop stop-color="#ff396d" stop-opacity=".55"/><stop offset="1" stop-color="#ff296a" stop-opacity="0"/></radialGradient></defs><rect width="930" height="530" fill="url(#mesh)"/><path d="'+outline+'" stroke="#91a3be77" fill="url(#dots)"/>'
let prev
for(let r of records){if(!pts[r.city])continue;let [x,y]=project(pts[r.city]);if(prev){let [a,b]=prev;svg+='<path d="M'+a+' '+b+' Q'+(a+x)/2+' '+Math.max(6,(b+y)/2-Math.abs(a-x)*.23)+' '+x+' '+y+'" fill="none" stroke="#ff597e" stroke-width="2.5" stroke-dasharray="6 4"/>'}prev=[x,y]}
let points=[],occupied=[]
for(let t of [...new Set([...named.reverse(),...Object.keys(cities)])]){
 let [x,y]=project(pts[t]),on=lit.includes(t);if(x<20||x>910||y<16||y>514)continue
 if(!on)svg+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="#b2c4e0aa"/>'
 let wide=t.length*23+26
 let dx=x>760?-wide:13
 if(!on&&(!Object.keys(cities).slice(0,16).includes(t)||scale<10))continue
 if(on)svg+='<g transform="translate('+x+' '+y+')"><circle r="46" fill="url(#aura)"/><circle r="13" stroke="#ff678c" stroke-width="2" fill="none"/><circle r="7" fill="#ff406f" stroke="white" stroke-width="2"/></g>'
 let shift=[0,-33,33,-66,66].find(v=>y+v>17&&y+v<512&&!occupied.some(([a,b,w])=>x+dx<a+w&&x+dx+wide>a&&Math.abs(y+v-b)<32))
 if(shift===undefined||(!on&&shift!==0))continue
 occupied.push([x+dx,y+shift,wide]);points.push([t,x,y,dx,shift,on])
}
node.innerHTML=svg+'</svg>'
for(let [t,x,y,dx,dy,on] of points){
 let b=document.createElementNS('http://www.w3.org/2000/svg','text')
 b.textContent=t;b.setAttribute('x',x+dx);b.setAttribute('y',y+dy+8);b.setAttribute('class',on?'lit':'');b.onclick=()=>choose(t);node.firstChild.append(b)
}
}
