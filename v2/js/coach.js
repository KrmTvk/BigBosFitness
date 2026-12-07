import {S,save} from './store.js';
import {B,toast} from './bus.js';
import {td,addD,wkStart,esc,ico,I} from './util.js';
import {lastSets} from './stats.js';
import {line} from './ui.js';

const rng=r=>{const m=String(r).match(/(\d+)(?:\s*-\s*(\d+))?/);const lo=m?+m[1]:10;return[lo,m&&m[2]?+m[2]:lo]};
const r25=x=>Math.max(0,Math.round(x/2.5)*2.5);

/* ---------- 4 haftalık blok ---------- */
export function blockWeek(){const s=S();if(!s.plan)return null;if(!s.blk){s.blk={s:wkStart(td())};save()}
  const wk=Math.round((new Date(wkStart(td())+'T12:00')-new Date(s.blk.s+'T12:00'))/6048e5);return{i:((wk%4)+4)%4,n:wk+1}}
export const isDeload=()=>{const b=blockWeek();return !!b&&b.i===3};
const BN=['Temel hafta','Yük artışı','Zirve haftası','Hafif hafta (deload)'];
const BT=['Formu oturt, tekrarları hedefe ulaştır.','Ağırlıkları kademeli artır.','Bu bloğun en ağır haftası, ağırlıkları zorla.','Ağırlıklar %15 azaltıldı, kaslar toparlanıyor. Zorlanma, rahat çalış.'];
export function blockCard(){const b=blockWeek();if(!b)return '';
  return `<div class="card" style="padding:12px 16px;${b.i===3?'border-color:rgba(62,166,255,.45)':''}"><div style="display:flex;justify-content:space-between;align-items:center"><div class="b" style="flex:1;min-width:0;font-size:15px">📅 Blok ${Math.floor((b.n-1)/4)+1} · ${b.i+1}. hafta: ${BN[b.i]}</div><div style="display:flex;gap:4px">${[0,1,2,3].map(k=>`<i style="width:18px;height:6px;border-radius:3px;background:${k<b.i?'var(--ac)':k===b.i?(b.i===3?'var(--ac3)':'var(--ac)'):'var(--s3)'};opacity:${k===b.i?1:.6}"></i>`).join('')}</div></div><div class="xs mu" style="margin-top:6px">${BT[b.i]}</div></div>`}

/* ---------- Uyku ve yorgunluk ---------- */
const SLP=[['5 saatten az',4.5,2],['5-6 saat',5.5,3],['6-7 saat',6.5,4],['7-8 saat',7.5,5],['8+ saat',8.5,5]],EN=['😫','😕','😐','🙂','💪'];
let wedit=false;
export const readiness=()=>{const w=S().well[td()];return w&&w.h&&w.en?Math.round((w.sc+w.en)/2*10)/10:null};
export function wellCard(){
  const w=S().well[td()];
  if(w&&w.h&&w.en&&!wedit){const r=readiness(),msg=r>=4?'Dinlenmiş görünüyorsun, bugün yüklen 💪':r>2.5?'Normal bir gün, planına devam.':'Toparlanman yetersiz: ağırlıkları %10 azalttım, rahat çalış.';
   return `<div class="card" style="padding:12px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="sm"><b>🌙 ${w.h} saat uyku · enerji ${EN[w.en-1]}</b><div class="xs mu" style="margin-top:3px">${msg}</div></div><button class="x" data-a="c.wedit" title="Değiştir">${ico(I.swap,15)}</button></div></div>`}
  return `<div class="card"><h2 style="margin-bottom:10px">🌙 Bugün nasılsın?</h2><div class="xs mu" style="margin-bottom:6px">Dün gece uykun</div><div class="pills">${SLP.map((x,i)=>`<button class="pill ${w&&w.h===x[1]?'on':''}" data-a="c.sl" data-i="${i}">${x[0]}</button>`).join('')}</div><div class="xs mu" style="margin:12px 0 6px">Enerjin</div><div class="pills">${EN.map((x,i)=>`<button class="pill ${w&&w.en===i+1?'on':''}" style="font-size:18px;padding:6px 16px" data-a="c.en" data-i="${i}">${x}</button>`).join('')}</div></div>`}
export function wellChart(){const W=S().well,ds=Object.keys(W).sort().slice(-14);if(ds.length<2)return '';
  return `<div class="card"><h2>🌙 Toparlanma (14 gün)</h2>${line(ds.map(d=>[d.slice(8)+'/'+d.slice(5,7),Math.round((W[d].sc+W[d].en)/2*10)/10]),'/5')}<div class="xs mu" style="margin-top:6px">Uyku ve enerjinin ortalaması. Düşük günlerde antrenman otomatik hafifler.</div></div>`}

/* ---------- Otomatik ilerleme önerisi ---------- */
export function suggest(e,date=td()){
  const [lo,hi]=rng(e.r),L=lastSets(e.n,date),dl=isDeload(),rd=readiness();
  let w=e.w>0?Math.max(2.5,r25(e.w)):0,r=lo,why='İlk sefer: hafif başla, formu oturt.';
  if(L&&L.length){
    const lw=Math.max(...L.map(x=>x.w)),top=L.filter(x=>x.w===lw),avg=Math.round(top.reduce((a,x)=>a+x.r,0)/top.length);
    const allHi=top.length>=Math.min(e.s,L.length)&&top.every(x=>x.r>=hi),anyLow=top.some(x=>x.r<lo);
    if(lw===0){const mr=Math.max(...top.map(x=>x.r));w=0;r=mr+(allHi?2:1);why=allHi?'Hedefe ulaştın: tekrarı artır, '+r+' dene.':'Geçen sefer '+mr+' yaptın, bugün '+r+' dene.'}
    else{w=lw;r=Math.min(hi,Math.max(lo,avg));
     if(allHi){const inc=lw>=60?5:2.5;w=lw+inc;r=lo;why='Geçen sefer tüm setlerde '+hi+' tekrara ulaştın → ağırlığı '+inc+' kg artır ('+w+' kg).'}
     else if(anyLow){const p2=lastSets(e.n,L[0].d);if(p2&&p2.some(x=>x.w===lw&&x.r<lo)){w=Math.max(2.5,r25(lw*.9));r=lo;why='Üst üste hedefin altında kaldın → ağırlığı %10 azalt ('+w+' kg), toparlayıp tekrar çık.'}else{r=lo;why='Geçen sefer hedef tekrarın altında kaldın. Aynı ağırlıkla '+lo+' tekrara ulaşmaya çalış.'}}
     else{r=Math.min(hi,r+1);why='Aynı ağırlıkla tekrarı artır, hedef '+r+' tekrar.'}}
  }
  if(w>0&&dl){w=Math.max(2.5,r25(w*.85));why='Hafif hafta: ağırlık %15 azaltıldı ('+w+' kg). '}
  else if(w>0&&rd!=null&&rd<=2.5){w=Math.max(2.5,r25(w*.9));why='Toparlanman düşük: ağırlık %10 azaltıldı ('+w+' kg). '}
  if(e.tired&&w>0&&!dl){w=Math.max(2.5,r25(w*.9));why='Yorgunum modu: ağırlık %10 azaltıldı ('+w+' kg). '}
  const ad=(S().wadj||{})[e.n];if(ad&&(w>0||ad>0)){w=Math.max(2.5,Math.round((w+ad)/2.5)*2.5);why='Elle ayarladın: '+w+' kg. '}
  return{w,r,why}}

export const actions={
 sl(d){const x=SLP[+d.i],W=S().well,t=td();W[t]=Object.assign(W[t]||{},{h:x[1],sc:x[2]});save();if(W[t].en)wedit=false;B.render()},
 en(d){const W=S().well,t=td();W[t]=Object.assign(W[t]||{},{en:+d.i+1});save();if(W[t].h)wedit=false;B.render()},
 wedit(){wedit=true;B.render()}
};
