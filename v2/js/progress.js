import {S,save} from './store.js';
import {B,toast} from './bus.js';
import {td,addD,wkStart,fmt,esc,dlabel,DS,MONTHS,e1} from './util.js';
import {GG} from './data.js';
import {groupOf} from './gen.js';
import {trained,weekDays,weekStats,prs,homeSets,streak} from './stats.js';
import {ring,bars,line} from './ui.js';
import {reportCard,goalCard} from './report.js';
import {wellChart} from './coach.js';
import {historyCard,anatCard,badgeCard,measCard,photoCard,cardioMin,CT} from './more.js';
export function view(){
  const s=S(),t=td(),tr=trained(),g=s.goals.wg,ws=weekStats();
  let h=`<div class="top"><h1>Gelişim</h1></div>`;
  h+=`<div class="card"><h2>Bu hafta</h2><div class="rings">${ring(Math.min(ws.days,g),g,'var(--ac)',ws.days+'/'+g,'Antrenman günü')}${ring(ws.sets,g*18,'var(--ac2)',ws.sets,'Set')}${ring(Math.round(ws.vol/1000*10)/10,Math.max(1,g*3),'var(--ac3)',Math.round(ws.vol/100)/10,'Ton hacim')}</div></div>`;
  h+=reportCard()+goalCard();
  // son 8 hafta hacim
  const wk=[];for(let i=7;i>=0;i--){const a=addD(wkStart(t),-7*i),days=Array.from({length:7},(_,k)=>addD(a,k));wk.push({a,v:s.log.filter(x=>days.includes(x.d)&&x.t!=='w').reduce((q,x)=>q+x.w*x.r,0)})}
  h+=`<div class="card"><h2>Haftalık hacim (kg)</h2>${bars(wk.map(x=>Math.round(x.v)),wk.map(x=>+x.a.slice(8)+' '+MONTHS[+x.a.slice(5,7)-1].slice(0,3)),7)}</div>`;
  // takvim: son 5 hafta
  const st=addD(wkStart(t),-28);h+=`<div class="card"><h2>Takvim</h2><div class="cal" style="margin-bottom:6px">${DS.map(d=>`<span class="xs mu" style="text-align:center">${d}</span>`).join('')}</div><div class="cal">${Array.from({length:35},(_,i)=>{const d=addD(st,i),n=s.log.filter(x=>x.d===d).length+homeSets(d),c=n>=15?'h3':n>=6?'h2':n>0?'h1':'';return `<i class="${c} ${d===t?'t':''}" ${d>t?'style="opacity:.35"':''}>${+d.slice(8)}</i>`}).join('')}</div><div class="xs mu" style="margin-top:10px">Seri: <b style="color:var(--tx)">${streak()} gün</b> · Bu ay: <b style="color:var(--tx)">${[...tr].filter(d=>d.slice(0,7)===t.slice(0,7)).length} antrenman</b></div></div>`;
  h+=anatCard();
  // kas grubu dağılımı (bu hafta)
  const cnt={};const w=weekDays();s.log.filter(x=>w.includes(x.d)).forEach(x=>{const gr=groupOf(x.n);if(gr)cnt[gr]=(cnt[gr]||0)+1});
  const ks=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
  h+=`<div class="card"><h2>Bu hafta çalışan kaslar</h2>${ks.length?ks.map(k=>`<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between" class="sm"><span>${GG[k]?GG[k][0]:k}</span><span class="mu">${cnt[k]} set</span></div><div class="bar"><i style="width:${cnt[k]/cnt[ks[0]]*100}%"></i></div></div>`).join(''):'<div class="empty sm">Bu hafta henüz set yok.</div>'}</div>`;
  const cw=cardioMin(weekDays()),cl=s.cardio.slice(-4).reverse();h+=`<div class="card"><h2>🏃 Kardio</h2><div class="stats" style="margin-bottom:${cl.length?6:0}px"><div><b>${cw}</b><span>Bu hafta (dk)</span></div><div><b>${s.cardio.reduce((a,c)=>a+c.min,0)}</b><span>Toplam (dk)</span></div></div>${cl.map(c=>{const T=CT.find(x=>x[0]===c.t)||CT[0];return `<div class="row"><div style="font-size:20px">${T[3]}</div><div class="g"><div class="b">${T[1]}</div><div class="xs mu">${dlabel(c.d)} · ${c.min} dk${c.km?' · '+c.km+' km':''}</div></div><div class="xs mu">~${c.kcal} kcal</div></div>`}).join('')}</div>`;
  // güç skoru + rekorlar
  const P=prs(),tot=Math.round(P.reduce((a,x)=>a+x.v,0));
  h+=`<div class="card"><h2>💪 Güç skoru</h2>${P.length?`<div class="stats" style="margin-bottom:6px"><div><b>${fmt(tot)}</b><span>Toplam tahmini 1RM (kg)</span></div><div><b>${P.length}</b><span>Takip edilen hareket</span></div></div>${P.slice(0,6).map((x,i)=>`<div class="row" data-a="x.hx" data-n="${esc(x.n)}" style="cursor:pointer"><div class="g"><div class="b">${i<3?['🥇','🥈','🥉'][i]+' ':''}${esc(x.n)}</div><div class="xs mu">${x.w} kg × ${x.r} · ${dlabel(x.d)}</div></div><div class="b">~${x.v} <span class="mu">›</span></div></div>`).join('')}`:'<div class="empty sm">Ağırlıklı set kaydettikçe rekorların burada görünür.</div>'}</div>`;
  // vücut ağırlığı
  const bd=s.body.slice(-12);
  h+=`<div class="card"><h2>⚖️ Vücut ağırlığı</h2>${line(bd.map(x=>[dlabel(x.d),x.kg]),' kg')}<div style="display:flex;gap:10px;margin-top:12px"><input class="in" id="bw" type="text" inputmode="decimal" placeholder="${s.body.length?s.body[s.body.length-1].kg:'Kilon (kg)'}"><button class="btn s" data-a="prog2.bw">Ekle</button></div></div>`;
  h+=wellChart()+historyCard()+measCard()+photoCard()+badgeCard();
  return h}
export const actions={bw(){const v=parseFloat(document.getElementById('bw').value.replace(',','.'));if(!(v>20&&v<400))return toast('Geçerli bir kilo gir');const b=S().body,t=td(),i=b.findIndex(x=>x.d===t);i>=0?b[i].kg=v:b.push({d:t,kg:v});b.sort((a,c)=>a.d<c.d?-1:1);S().prof.wt=v;save();toast('Kaydedildi');B.render()}};
