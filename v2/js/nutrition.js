import {S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,esc,ico,I} from './util.js';
import {FD,FC} from './data.js';
import {ring} from './ui.js';
let q='',cat='',sel=-1,gram=0;
const fx=(f,g)=>({k:Math.round(f[2]*g/100),p:Math.round(f[3]*g/100*10)/10,c:Math.round(f[4]*g/100*10)/10,f:Math.round(f[5]*g/100*10)/10});
const day=()=>S().food[td()]||[];
export function view(){
  const s=S(),t=td(),L=day(),T=L.reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f}),{k:0,p:0,c:0,f:0}),w=s.water[t]||0,g=s.goals;
  let h=`<div class="top"><h1>Beslenme</h1></div>`;
  h+=`<div class="card"><div class="rings">${ring(Math.round(T.k),g.kcal,'var(--ac2)',Math.round(T.k),'/ '+g.kcal+' kcal',96)}${ring(Math.round(T.p),g.prot,'var(--ac)',Math.round(T.p),'/ '+g.prot+' g protein',96)}</div><div class="stats" style="margin:16px 0 0"><div><b>${Math.round(T.c)}</b><span>Karbonhidrat (g)</span></div><div><b>${Math.round(T.f)}</b><span>Yağ (g)</span></div></div></div>`;
  h+=`<div class="card"><h2>${ico(I.drop,18)} Su</h2><div class="pills">${Array.from({length:g.water},(_,i)=>`<button class="pill ${i<w?'on':''}" style="width:42px;height:42px;justify-content:center;padding:0" data-a="food.water" data-i="${i}">${ico(I.drop,16)}</button>`).join('')}</div><div class="xs mu" style="margin-top:8px">${w} / ${g.water} bardak (≈ ${(w*.25).toFixed(1)} litre)</div></div>`;
  h+=`<div class="card"><h2>Bugün yediklerin</h2>${L.length?L.map((x,i)=>`<div class="row"><div class="g"><div class="b">${esc(x.n)}</div><div class="xs mu">${x.g} g · ${x.k} kcal · P ${x.p} g</div></div><button class="x" data-a="food.del" data-i="${i}">${ico(I.x,16)}</button></div>`).join(''):'<div class="empty sm">Henüz bir şey eklemedin.</div>'}</div>`;
  h+=`<div class="card"><h2>Besin ekle</h2><input class="in" id="fq" placeholder="Besin ara…" value="${esc(q)}" data-i="food.q"><div class="scroll" style="margin-top:10px"><button class="pill ${cat?'':'on'}" data-a="food.cat" data-v="">Hepsi</button>${Object.keys(FC).map(k=>`<button class="pill ${cat===k?'on':''}" data-a="food.cat" data-v="${k}">${FC[k]}</button>`).join('')}</div><div id="fl">${list()}</div><div class="xs mu" style="margin-top:10px">Değerler 100 g için yaklaşık değerlerdir; pişirme ve markaya göre değişir.</div></div>`;
  return h}
export function list(){const a=FD.map((f,i)=>({f,i})).filter(x=>(!cat||x.f[1]===cat)&&(!q||x.f[0].toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr'))));if(!a.length)return '<div class="empty sm">Besin bulunamadı.</div>';
  return a.slice(0,30).map(({f,i})=>{const o=sel===i,g=o?(gram||f[6]):f[6],v=fx(f,g);return `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;cursor:pointer" data-a="food.sel" data-i="${i}"><b>${esc(f[0])}</b><span class="xs mu">100 g: ${f[2]} kcal · P ${f[3]}</span></div>${o?`<div style="margin-top:10px"><div class="step"><button data-a="food.g" data-d="-10">${ico(I.minus)}</button><div class="v"><b>${g}</b><span>gram</span></div><button data-a="food.g" data-d="10">${ico(I.plus)}</button></div><div class="sm" style="margin:10px 0">${v.k} kcal · Protein ${v.p} g · Karb ${v.c} g · Yağ ${v.f} g</div><button class="btn" data-a="food.add" data-i="${i}">Günlüğe ekle</button></div>`:''}</div>`}).join('')}
export const actions={
 water(d){const t=td(),w=S().water,n=+d.i+1;w[t]=(w[t]||0)===n?n-1:n;save();B.render()},
 del(d){day().splice(+d.i,1);save();B.render()},
 cat(d){cat=d.v;B.render()},
 sel(d){const i=+d.i;sel=sel===i?-1:i;gram=sel>=0?FD[sel][6]:0;document.getElementById('fl').innerHTML=list()},
 g(d){gram=Math.max(10,gram+ +d.d);document.getElementById('fl').innerHTML=list()},
 add(d){const f=FD[+d.i],g=gram||f[6],v=fx(f,g),t=td(),F=S().food;F[t]=F[t]||[];F[t].push({n:f[0],g,k:v.k,p:v.p,c:v.c,f:v.f});sel=-1;gram=0;save();toast('Eklendi');B.render()}
};
export const inputs={q(el){q=el.value;document.getElementById('fl').innerHTML=list()}};
