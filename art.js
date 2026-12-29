import {photo} from "./core.js?v=261229b"
const cache=new Map()
function image(url){if(!cache.has(url))cache.set(url,(async()=>{
 let img=new Image();img.src=url;await img.decode();return img})());return cache.get(url)}
const board=(w,h)=>{let can=document.createElement('canvas');can.width=w;can.height=h;return can}
export function product(k){
 if(!cache.has(k))cache.set(k,(async()=>{
 let url=photo(k),img=await image(url),w=img.naturalWidth,h=img.naturalHeight
 if(url.endsWith('.svg')){let m=(await (await fetch(url)).text()).match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);w=m[2];h=m[3]}
 let r=Math.min(1,1050/Math.max(w,h));w=Math.round(w*r);h=Math.round(h*r)
 let tmp=board(w,h),ctx=tmp.getContext('2d');ctx.drawImage(img,0,0,w,h)
 let px=ctx.getImageData(0,0,w,h).data,L=w,R=0,T=h,B=0
 for(let j=3;j<px.length;j+=4)if(px[j]>90){let x=(j>>2)%w,y=Math.floor((j>>2)/w);L=Math.min(L,x);R=Math.max(R,x);T=Math.min(T,y);B=Math.max(B,y)}
 if(R<=L)return tmp
 let W=R-L+1,H=B-T+1,turn=W>2*H,can=board(turn?H:W,turn?W:H),c=can.getContext('2d')
 if(turn){c.translate(H,0);c.rotate(Math.PI/2)}c.drawImage(tmp,L,T,W,H,0,0,W,H)
 return can})())
 return cache.get(k)
}
export function grad(c,x,y,w,h,cols){let g=c.createLinearGradient(x,y,w,h);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
