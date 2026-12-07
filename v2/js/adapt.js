// Bozulmayan program: kaçırılan günü kaydır, modlarla uyarla, seri yerine haftalık hedef
import {S,save} from './store.js';
import {td,dIdx,addD,wkStart,DAYS,esc} from './util.js';
import {LIB} from './data.js';
import {weekDays,trained,weekStats} from './stats.js';
import {blockWeek} from './coach.js';
import {B} from './bus.js';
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

// Günlük koç notu: her notun nedeni açık yazılır
export function noteCard(readiness){const s=S();if(!s.plan)return'';const N=[],t=td(),g=s.goals,ws=weekStats(),left=7-dIdx(),need=Math.max(0,g.wg-ws.days),rd=readiness&&readiness();
  if(rd!=null&&rd<=2.5)N.push(['Bugün hafif git','Uyku ve enerjin düşük göründü. Ağırlıkları artırma, formu koru. Toparlanma, kasın büyüdüğü yerdir.']);
  else if(rd!=null&&rd>=4)N.push(['Bugün güçlüsün','Uyku ve enerjin iyi. Hedef tekrarlara ulaşırsan ağırlığı artırmak için doğru gün.']);
  if(need>0&&need<=left)N.push([need+' antrenman kaldı','Haftalık hedefin '+g.wg+' gün, '+ws.days+' yaptın. Haftada '+left+' gün var, '+(need<left?'rahat yetişir':'her gün gerekecek')+'. Tek gün kaçırmak bir şeyi bozmaz.']);
  else if(need===0)N.push(['Haftalık hedef tamam','Bu hafta '+ws.days+' gün antrenman yaptın. Fazlası bonus; dinlenmek de programın parçası.']);
  const F=(s.food[t]||[]),pr=F.reduce((a,x)=>a+x.p,0),hr=new Date().getHours();
  if(F.length&&hr>=17&&g.prot-pr>40)N.push(['Protein geride','Hedefinin '+Math.round(g.prot-pr)+' g altındasın. Akşam öğününe tavuk, yumurta veya yoğurt eklersen kas onarımı için yeterli olur.']);
  if(!N.length)return'';
  return `<div class="card"><h2>🧠 Koç notu</h2>${N.slice(0,3).map(n=>`<div class="row" style="display:block"><div class="b">${esc(n[0])}</div><div class="xs mu" style="margin-top:3px">${esc(n[1])}</div></div>`).join('')}</div>`}

// Döngüsel program: her yeni blokta (4 haftada bir) yardımcı hareketler tazelenir, ana hareketler ilerlemeye devam eder
const wn=t=>{const m=String(t||'').match(/(\d+(?:[.,]\d+)?)\s*(?:-\s*\d+(?:[.,]\d+)?)?\s*kg/);return m?parseFloat(m[1].replace(',','.')):0};
export function autoBlock(){const s=S(),b=blockWeek();if(!b||!s.plan)return;const no=Math.floor((b.n-1)/4)+1;if(no<2||b.i!==0||(s.blkr||1)>=no)return;
  const prev=JSON.parse(JSON.stringify(s.plan)),used=new Set();s.plan.forEach(d=>d&&d.ex.forEach(e=>used.add(e.n)));let ch=0;
  s.plan.forEach(d=>{if(!d)return;d.ex=d.ex.map(e=>{const l=lib(e.n);if(!l||l[3]===1)return e;
    const alt=LIB.filter(x=>x[0]===l[0]&&x[3]===0&&!used.has(x[1])&&(x[2]===''?l[2]==='':l[2]!==''));if(!alt.length)return e;
    const x=alt[(no+ch)%alt.length];used.add(x[1]);ch++;return Object.assign({},e,{n:x[1],g:x[0],w:wn(x[2])})})});
  s.blkr=no;s.blkn={no,ch,prev};save()}
export function newBlockCard(){const s=S(),k=s.blkn,b=blockWeek();if(!k||!b||Math.floor((b.n-1)/4)+1!==k.no||b.i!==0)return'';
  return `<div class="card" style="border-color:rgba(198,255,58,.35)"><div class="kick">🔄 Blok ${k.no} başladı</div><div class="b" style="margin:4px 0">${k.ch?k.ch+' yardımcı hareket tazelendi':'Program aynı kaldı'}</div><div class="xs mu" style="margin-bottom:${k.ch?12:0}px">Ana hareketlerin devam ediyor, ağırlıkların kaldığın yerden ilerler. Aynı hareketlerle sıkılmaman ve kasların yeni uyarı alması için yardımcı hareketler her blokta değişir.</div>${k.ch?`<button class="btn g" style="padding:12px" data-a="today.undob">Eski hareketlere dön</button>`:''}</div>`}
