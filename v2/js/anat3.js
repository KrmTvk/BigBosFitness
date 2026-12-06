import {seg} from './fig.js';
import {GG} from './data.js';
const LM='#c6ff3a',BASE='#2f2f39',OFF='#44444f';
let Y=0,sel=null;
export const PAL={goğ:'#ff6b6b',omz:'#ff9f43',bic:'#feca57',tri:'#ff7ab8',önk:'#a29bfe',kar:'#48dbfb',yan:'#1dd1a1',bac:'#54a0ff',icb:'#9b6dff',kly:'#00d2d3',kvl:'#8395a7',bal:'#ee5253',kal:'#f368e0',sır:'#10ac84',krk:'#c8d6e5',trp:'#ffbe76',bel:'#badc58',boy:'#dff9fb'};
export const selectG=g=>{sel=sel===g?null:g;redraw();info()};
export const setYaw=v=>{Y=v};
export function body(c,yaw,sl,at){
  const th=yaw*Math.PI/180,co=Math.cos(th),si=Math.sin(th),CX=100,mx=Math.max(1,...Object.values(c));
  const V=(x,y,z)=>[CX+x*co+z*si,y,-x*si+z*co],it=[];
  const cap=(a,b,w0,d0,w1,d1,fill,op,g,bias=0)=>{const A=V(...a),B=V(...b);let p=seg(A,B,Math.hypot(w0*co,d0*si),Math.hypot(w1*co,d1*si),fill,op,g);if(g&&g===sl)p=p.replace('<path ','<path stroke="#fff" stroke-width="1.3" ');it.push([(A[2]+B[2])/2+bias,p])};
  const mu=(g,a,b,w0,d0,w1,d1)=>{const n=c[g]||0;if(at)cap(a,b,w0,d0,w1,d1,PAL[g],sl&&sl!==g?.45:1,g,.4);else cap(a,b,w0,d0,w1,d1,n?LM:OFF,n?+(.3+.7*n/mx).toFixed(2):1,g,.4)};
  const both=f=>{f(1);f(-1)};
  // gövde ve baş (taban)
  cap([0,88,0],[0,198,0],29,16,19,14,BASE);
  const hd=V(0,34,0);it.push([0.3,`<circle cx="${hd[0].toFixed(1)}" cy="34" r="17" fill="${BASE}"/>`]);
  cap([0,52,0],[0,68,0],6,6,7,7,BASE);
  both(s=>{
    cap([s*34,80,0],[s*44,132,0],7,7,6,6,BASE);cap([s*45,134,0],[s*50,180,0],5.5,5.5,4,4,BASE);
    cap([s*15,200,0],[s*17,282,0],11.5,10.5,7.5,7.5,BASE);cap([s*17,284,0],[s*16,352,0],7.5,7.5,4.5,4.5,BASE);cap([s*16,355,2],[s*16,358,13],4.5,4.5,4,4,BASE);
    // kaslar
    mu('omz',[s*32,80,0],[s*34,86,0],10,10,10,10);
    mu('goğ',[s*3,90,10],[s*21,93,9],11,5,11,5);
    mu('bic',[s*40,92,5],[s*45,124,5],6,5,5,4.5);
    mu('tri',[s*40,92,-5],[s*45,124,-5],6,5,5,4.5);
    mu('önk',[s*46,138,0],[s*50,176,0],5.8,5.8,4.5,4.5);
    mu('yan',[s*17,132,3],[s*15,182,2],5.5,6,5,5);
    mu('bac',[s*15,208,7],[s*17,266,6],11,6,8,5);mu('bac',[s*15,214,-7],[s*17,268,-6],10,6,7.5,5);
    mu('icb',[s*8,216,0],[s*10,258,0],5,5,4.5,4.5);
    mu('kly',[s*25,198,0],[s*25,206,0],7,7,7,7);
    mu('kvl',[s*16,292,4],[s*16,344,3],5,4,3.5,3);
    mu('bal',[s*16,290,-5],[s*16,334,-4],7,5.5,4.5,4);
    mu('kal',[s*10,203,-11],[s*10,213,-11],11,8,11,8);
    mu('sır',[s*13,102,-11],[s*9,152,-9],11,5,7,5);
    mu('krk',[s*15,94,-12],[s*15,100,-12],7,4,7,4);
    mu('trp',[s*6,68,-8],[s*24,80,-7],6,5,6,5);
  });
  mu('kar',[0,124,12],[0,186,11],9,4.5,8,4);
  mu('bel',[0,162,-8],[0,192,-7],8,5,8,5);
  mu('boy',[0,53,0],[0,66,0],6.6,6.6,7.4,7.4);
  it.sort((a,b)=>a[0]-b[0]);
  return `<ellipse cx="100" cy="361" rx="52" ry="7" fill="#000" opacity=".4"/>`+it.map(x=>x[1]).join('')}
export function svg(c,h=300,at=false){
  return `<svg data-a3="1" data-at="${at?1:0}" data-c='${JSON.stringify(c)}' viewBox="30 4 140 366" height="${h}" style="display:block;margin:0 auto;touch-action:pan-y;cursor:grab;background:radial-gradient(circle at 50% 40%,#1f1f26,#141418);border-radius:18px;width:100%"><g class="a3b">${body(c,Y,sel,at)}</g></svg>`}
const info=()=>{const el=document.getElementById('a3i'),sv=document.querySelector('svg[data-a3]');if(!el||!sv)return;const c=JSON.parse(sv.dataset.c);if(sel){el.innerHTML=`<b style="color:var(--tx);font-size:15px">${GG[sel]?GG[sel][0]:sel}</b>${sv.dataset.at==='1'?'':': '+(c[sel]||0)+' set'}`}};
const redraw=()=>{const sv=document.querySelector('svg[data-a3]');if(!sv)return;sv.querySelector('.a3b').innerHTML=body(JSON.parse(sv.dataset.c),Y,sel,sv.dataset.at==='1')};
let dr=null;
if(typeof document!=='undefined'){
 document.addEventListener('pointerdown',e=>{const sv=e.target.closest&&e.target.closest('svg[data-a3]');if(sv)dr={x:e.clientX,y:Y,m:0,t:e.target}});
 document.addEventListener('pointermove',e=>{if(!dr)return;const d=e.clientX-dr.x;dr.m=Math.max(dr.m,Math.abs(d));if(dr.m>4){Y=dr.y+d*.9;redraw()}});
 document.addEventListener('pointerup',()=>{if(dr&&dr.m<=4){const g=dr.t.getAttribute&&dr.t.getAttribute('data-g');sel=g&&g!==sel?g:null;redraw();info()}dr=null});
 document.addEventListener('pointercancel',()=>{dr=null})}
