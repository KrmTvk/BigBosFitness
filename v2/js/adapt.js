// Bozulmayan program: kaçırılan günü kaydır, modlarla uyarla, seri yerine haftalık hedef
import {S,save} from './store.js';
import {td,dIdx,addD,wkStart,DAYS,esc} from './util.js';
import {LIB} from './data.js';
import {weekDays,trained,weekStats} from './stats.js';
export const MODES=[['n','Normal'],['t','⏱ 30 dk'],['e','🏠 Ekipmansız'],['y','😴 Yorgunum']];
export const mode=()=>{const a=S().am;return a&&a.d===td()?a.m:'n'};
const lib=n=>LIB.find(x=>x[1]===n);
const POOL=['Şınav','Glute Bridge','Reverse Crunch','Plank','Superman'];
export function adapt(day,m){
  if(!day||m==='n')return day;
  if(m==='t'){const o=day.ex.map((x,i)=>[x,i]).sort((a,b)=>((lib(b[0].n)||[])[3]|0)-((lib(a[0].n)||[])[3]|0)||a[1]-b[1]).map(a=>a[0]),ex=[];let tot=0;
    for(const x of o){let s=Math.min(x.s,3);if(tot+s>10)s=10-tot;if(s<2&&ex.length)break;if(s<1)break;ex.push(Object.assign({},x,{s}));tot+=s;if(tot>=10)break}
    return{t:day.t+' · 30 dk',ex}}
  if(m==='y')return{t:day.t+' · Hafif',ex:day.ex.map(x=>Object.assign({},x,{s:Math.max(2,x.s-1),tired:1}))};
  if(m==='e'){const used=new Set(),ex=[];
    const mk=(l,s)=>{used.add(l[1]);ex.push({n:l[1],g:l[0],s,r:l[5]==='sec'?'30':'12',w:0})};
    day.ex.forEach(x=>{const l=lib(x.n);if(l&&l[2]===''){if(!used.has(x.n)){used.add(x.n);ex.push(Object.assign({},x))}return}
      const g=l?l[0]:x.g,c=LIB.find(y=>y[0]===g&&y[2]===''&&!used.has(y[1]));if(c)mk(c,x.s)});
    POOL.forEach(n=>{if(ex.length<4&&!used.has(n)){const l=lib(n);if(l)mk(l,3)}});
    return{t:day.t+' · Ekipmansız',ex}}
  return day}
export function missed(){const s=S(),p=s.plan;if(!p)return[];const wd=weekDays(),tr=trained(),cov=new Set(wd.map(d=>s.cov&&s.cov[d]).filter(x=>x!=null)),di=dIdx();
  return wd.map((d,i)=>i<di&&p[i]&&!tr.has(d)&&!cov.has(i)?i:-1).filter(i=>i>=0)}
export function goalWeeks(){const g=S().goals.wg,b=wkStart(td());let n=0;for(let k=0;k<8;k++)if(weekStats(addD(b,-7*k)).days>=g)n++;return n}
export function missedCard(ex){const m=missed().filter(i=>i!==ex);if(!m.length)return'';const i=m[0],d=S().plan[i];
  return `<div class="card" style="border-color:rgba(255,180,60,.35)"><div class="kick" style="color:var(--ac3)">Sorun değil 👍</div><div class="b" style="margin:4px 0">${DAYS[i]} günkü "${esc(d.t)}" kaldı</div><div class="xs mu" style="margin-bottom:12px">Hafta bitmedi. Bugün onu yapabilir ya da haftadan çıkarabilirsin.</div><div style="display:flex;gap:10px"><button class="btn" style="padding:12px" data-a="today.shift" data-i="${i}">Bugün yap</button><button class="btn g" style="padding:12px" data-a="today.skp" data-i="${i}">Çıkar</button></div></div>`}
export function modeCard(){const s=S();if(!s.plan||s.log.some(x=>x.d===td()))return'';const m=mode();
  return `<div class="card"><h2>Antrenman modu</h2><div class="pills">${MODES.map(x=>`<button class="pill ${m===x[0]?'on':''}" data-a="today.mode" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>${m!=='n'?`<div class="xs mu" style="margin-top:8px">${m==='t'?'Ana hareketler korundu, set sayısı 30 dakikaya göre kısaltıldı.':m==='e'?'Ekipman gerektirenler vücut ağırlığı hareketleriyle değiştirildi.':'Set sayısı azaltıldı, ağırlıklar %10 düşürüldü. Yine de gelmen önemli.'}</div>`:''}</div>`}
