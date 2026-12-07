import {S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,addD,wkStart,esc,ico,I,fmt,dlabel,DS,e1} from './util.js';
import {LIB,GG} from './data.js';
import {groupOf} from './gen.js';
import {weekDays,best1rm,prs,trained} from './stats.js';
import {blockWeek} from './coach.js';

/* ---------- Haftalık özet ---------- */
let rw='last';
const refOf=()=>{const cur=wkStart(td());return rw==='cur'?cur:addD(cur,-7)};
export function sumWeek(ref){
  const s=S(),W=weekDays(ref),L=s.log.filter(x=>W.includes(x.d)&&x.t!=='w'),t=trained(),g={};
  L.forEach(x=>{const k=groupOf(x.n);if(k)g[k]=(g[k]||0)+1});
  const pr=[...new Set(L.map(x=>x.n))].filter(n=>{const b=best1rm(n,ref),m=Math.max(0,...L.filter(x=>x.n===n&&x.w>0).map(x=>e1(x.w,x.r)));return b>0&&m>b});
  const fd=W.filter(d=>(s.food[d]||[]).length),prot=fd.length?fd.reduce((a,d)=>a+s.food[d].reduce((q,x)=>q+x.p,0),0)/fd.length:0;
  const wd=W.filter(d=>(s.water[d]||0)>0),wat=wd.length?wd.reduce((a,d)=>a+s.water[d],0)/wd.length:0;
  return{ref,days:W.filter(d=>t.has(d)).length,sets:L.length,vol:L.reduce((a,x)=>a+x.w*x.r,0),cmin:(s.cardio||[]).filter(c=>W.includes(c.d)).reduce((a,c)=>a+c.min,0),pr,g,prot:Math.round(prot),wat:Math.round(wat*10)/10,body:s.body.filter(b=>W.includes(b.d)).length}}
export function insights(a,p){
  const s=S(),o=[],goal=s.goals.wg;
  o.push(a.days>=goal?['ok','Haftalık hedefini tamamladın 🎉 ('+a.days+'/'+goal+' gün)']:['w','Hedefin '+goal+' gün, '+a.days+' gün yaptın.']);
  if(p.vol>0&&a.vol>0){const pc=Math.round((a.vol-p.vol)/p.vol*100);if(pc>=5)o.push(['ok','Toplam hacmin önceki haftaya göre %'+pc+' arttı.']);else if(pc<=-15)o.push(['w','Hacmin %'+(-pc)+' düştü. Hafif hafta değilse toparlanıp tempoyu geri al.'])}
  const miss=['goğ','sır','bac','omz'].filter(k=>!a.g[k]);if(a.sets>0&&miss.length)o.push(['w',miss.map(k=>GG[k][0]).join(', ')+' çalışmadın. Dengeli gelişim için programına ekle.']);
  if(a.pr.length)o.push(['ok',a.pr.length+' harekette rekor kırdın: '+a.pr.slice(0,3).join(', ')+(a.pr.length>3?'…':'')]);
  if(a.prot&&a.prot<s.goals.prot*.85)o.push(['w','Protein ortalaman '+a.prot+' g, hedefin '+s.goals.prot+' g.']);
  if(!a.body)o.push(['w','Bu hafta tartılmadın. Haftada bir tartılmak gidişatı görmeni sağlar.']);
  const b=blockWeek();if(b&&b.i===2)o.push(['i','Gelecek hafta hafif hafta (deload): ağırlıklar otomatik azalır.']);else if(b&&b.i===3)o.push(['i','Bu hafta hafif hafta, gelecek hafta yeni blok başlıyor.']);
  return o}
export function reportCard(){
  const ref=refOf(),a=sumWeek(ref),p=sumWeek(addD(ref,-7)),ks=Object.keys(a.g).sort((x,y)=>a.g[y]-a.g[x]),dv=(x,y)=>y>0?(x>=y?'▲ ':'▼ ')+fmt(Math.abs(x-y)):'';
  const ic={ok:'✅',w:'⚠️',i:'ℹ️'};
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h2 style="margin:0">📊 Haftalık özet</h2><div class="pills"><button class="pill ${rw==='last'?'on':''}" data-a="r.rw" data-v="last">Geçen hafta</button><button class="pill ${rw==='cur'?'on':''}" data-a="r.rw" data-v="cur">Bu hafta</button></div></div>
  <div class="xs mu" style="margin-bottom:10px">${dlabel(ref)} – ${dlabel(addD(ref,6))}</div>
  <div class="stats" style="margin-bottom:8px"><div><b>${a.days}</b><span>Gün ${dv(a.days,p.days)}</span></div><div><b>${a.sets}</b><span>Set ${dv(a.sets,p.sets)}</span></div></div>
  <div class="stats" style="margin-bottom:10px"><div><b>${fmt(a.vol)}</b><span>Hacim (kg) ${dv(a.vol,p.vol)}</span></div><div><b>${a.cmin}</b><span>Kardio (dk)</span></div></div>
  ${ks.length?`<div class="xs mu" style="margin-bottom:10px">En çok: <b style="color:var(--tx)">${GG[ks[0]]?GG[ks[0]][0]:ks[0]}</b> (${a.g[ks[0]]} set)${a.prot?' · Protein ort. '+a.prot+' g':''}${a.wat?' · Su ort. '+a.wat+' bardak':''}</div>`:''}
  ${a.sets||a.cmin?insights(a,p).map(x=>`<div class="row" style="padding:9px 0"><div>${ic[x[0]]}</div><div class="g sm">${esc(x[1])}</div></div>`).join(''):'<div class="empty sm">Bu hafta için kayıt yok.</div>'}${a.sets||a.cmin?'<button class="btn g" style="margin-top:12px" data-a="r.img">🖼️ Görsel olarak paylaş</button>':''}</div>`}
export function reportBanner(){const d=new Date().getDay();if(d!==0&&d!==1)return '';const a=sumWeek(addD(wkStart(td()),d===0?0:-7));if(!a.sets&&!a.cmin)return '';
  return `<div class="card" style="padding:12px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="sm"><b>📊 ${d===0?'Bu haftanın':'Geçen haftanın'} özeti hazır</b><div class="xs mu" style="margin-top:3px">${a.days} gün · ${a.sets} set${a.pr.length?' · '+a.pr.length+' rekor':''}</div></div><button class="btn s g" data-a="r.go">Gör</button></div></div>`}

/* ---------- Hedefler ---------- */
let gd=null;
const curKg=()=>{const b=S().body;return b.length?b[b.length-1].kg:S().prof.wt||0};
const bestE=n=>{const p=prs().find(x=>x.n===n);return p?p.v:0};
export function goalCard(){
  const s=S(),G=s.tg;
  const rows=G.map((g,i)=>{
    const cur=g.k==='kg'?curKg():bestE(g.n),den=g.t-g.f,pct=den?Math.max(0,Math.min(100,Math.round((cur-g.f)/den*100))):0,left=Math.round((new Date(g.d+'T12:00')-new Date(td()+'T12:00'))/864e5),wk=Math.max(0,left/7);
    let note='';
    if(pct>=100)note='🎉 Hedefe ulaştın!';
    else if(left<0)note='Süre doldu. Yeni bir tarih belirleyebilirsin.';
    else{const rem=Math.abs(g.t-cur),need=wk>0?rem/wk:rem;
     if(g.k==='kg'){const b=s.body.filter(x=>x.d>=addD(td(),-28));let rate=0;if(b.length>=2){const dw=(new Date(b[b.length-1].d)-new Date(b[0].d))/6048e5;rate=dw>0?(b[0].kg-b[b.length-1].kg)/dw*(g.t<g.f?1:-1):0}
      note=`Kalan ${Math.round(rem*10)/10} kg · haftada ~${Math.round(need*10)/10} kg gerekiyor`+(b.length>=2?` (şu an ${rate>0?'+':''}${Math.round(rate*10)/10} kg/hafta ilerliyorsun)`:'')+(need>1?' · hedef iddialı, süreyi uzatmayı düşün':'')}
     else note=`Kalan ~${Math.round(rem*10)/10} kg (tahmini 1RM) · ${Math.ceil(wk)} hafta · haftada ~${Math.round(need*10)/10} kg artış gerekiyor`}
    return `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><div class="b">${g.k==='kg'?'⚖️ '+g.t+' kg':'🏋️ '+esc(g.n)+' → '+g.t+' kg'}</div><div class="xs mu">${dlabel(g.d)} tarihine kadar · ${g.k==='kg'?'şu an '+cur+' kg':'şu an ~'+cur+' kg'}</div></div><button class="x" data-a="r.gdel" data-i="${i}">${ico(I.x,15)}</button></div><div class="bar" style="margin:8px 0 6px"><i style="width:${pct}%"></i></div><div class="xs mu">%${pct} · ${esc(note)}</div></div>`}).join('');
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:${G.length?4:0}px"><h2 style="margin:0">🎯 Hedeflerim</h2><button class="btn s g" data-a="r.gnew">${ico(I.plus,16)} Hedef</button></div>${rows||'<div class="xs mu" style="margin-top:8px">Örn. "3 ayda 5 kilo ver" ya da "Bench press 60 kg". Hedef koy, ilerlemeni ve gereken hızı göstereyim.</div>'}</div>`}
const gDraw=()=>{const names=[...new Set(LIB.map(x=>x[1]))].sort((a,b)=>a.localeCompare(b,'tr'));
  ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="r.gx">${ico(I.x,18)}</button><span class="b">Yeni hedef</span><span style="width:36px"></span></div>
  <div class="pills"><button class="pill ${gd.k==='kg'?'on':''}" data-a="r.gk" data-v="kg">Vücut ağırlığı</button><button class="pill ${gd.k==='lift'?'on':''}" data-a="r.gk" data-v="lift">Hareket gücü</button></div>
  ${gd.k==='lift'?`<label class="l">Hareket</label><select class="in" id="gn">${names.map(n=>`<option ${gd.n===n?'selected':''}>${esc(n)}</option>`).join('')}</select><label class="l">Hedef ağırlık (kg, tahmini tek tekrar gücü)</label>`:`<label class="l">Şu anki kilon (kg)</label><input class="in" id="gf" type="text" inputmode="decimal" value="${curKg()||''}"><label class="l">Hedef kilon (kg)</label>`}
  <input class="in" id="gt" type="text" inputmode="decimal" placeholder="Örn. ${gd.k==='kg'?'75':'60'}">
  <label class="l">Hedef tarihi</label><input class="in" id="gdt" type="date" value="${gd.d}">
  <button class="btn" style="margin-top:18px" data-a="r.gs">Hedefi kaydet</button>`)};

export const actions={
 async img(){const ref=refOf(),a=sumWeek(ref),ks=Object.keys(a.g).sort((x,y)=>a.g[y]-a.g[x]),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b0d12');g.addColorStop(1,'#14181f');x.fillStyle=g;x.fillRect(0,0,W,H);
  let rg=x.createRadialGradient(W,0,0,W,0,800);rg.addColorStop(0,'rgba(200,255,60,.32)');rg.addColorStop(1,'rgba(200,255,60,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
  rg=x.createRadialGradient(0,H,0,0,H,700);rg.addColorStop(0,'rgba(74,168,255,.25)');rg.addColorStop(1,'rgba(74,168,255,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
  const F='-apple-system,Helvetica,Arial,sans-serif';x.fillStyle='#c8ff3c';x.font='700 34px '+F;x.fillText('BIGBOS FITNESS',80,130);
  x.fillStyle='#fff';x.font='800 88px '+F;x.fillText('Haftalık özet',80,240);x.fillStyle='#8b90a0';x.font='500 36px '+F;x.fillText(dlabel(ref)+' – '+dlabel(addD(ref,6)),80,300);
  const cells=[[a.days,'Antrenman günü'],[a.sets,'Set'],[fmt(a.vol),'Hacim (kg)'],[a.cmin,'Kardio (dk)']];
  cells.forEach((v,i)=>{const cx=80+(i%2)*470,cy=380+Math.floor(i/2)*270;x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.roundRect?x.roundRect(cx,cy,450,240,36):x.rect(cx,cy,450,240);x.fill();x.fillStyle='#fff';x.font='800 110px '+F;x.fillText(String(v[0]),cx+36,cy+135);x.fillStyle='#8b90a0';x.font='500 34px '+F;x.fillText(v[1],cx+36,cy+195)});
  x.fillStyle='#fff';x.font='700 44px '+F;let y=990;if(ks.length){x.fillText('En çok çalışan: '+(GG[ks[0]]?GG[ks[0]][0]:ks[0]),80,y);y+=70}
  if(a.pr.length){x.fillStyle='#c8ff3c';x.fillText('🏆 '+a.pr.length+' yeni rekor',80,y);y+=70}
  if(a.prot){x.fillStyle='#8b90a0';x.font='500 38px '+F;x.fillText('Protein ort. '+a.prot+' g',80,y)}
  x.fillStyle='#8b90a0';x.font='500 30px '+F;x.fillText('Türkçe konuşan kişisel antrenörüm',80,H-80);
  c.toBlob(async b=>{if(!b)return toast('Görsel oluşturulamadı');const f=new File([b],'haftalik-ozet.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Haftalık özet'});return}}catch(e){if(e&&e.name==='AbortError')return}const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='haftalik-ozet.png';document.body.appendChild(l);l.click();l.remove();toast('Görsel indirildi')})},
 rw(d){rw=d.v;B.render()},
 go(){B.tab='chart';B.render();window.scrollTo(0,0)},
 gnew(){gd={k:'kg',n:'Floor Press',d:addD(td(),84)};gDraw()},
 gk(d){const t=document.getElementById('gt'),dt=document.getElementById('gdt');gd.d=dt?dt.value||gd.d:gd.d;gd.k=d.v;gDraw()},
 gx(){ov(null)},
 gs(){const num=id=>{const e=document.getElementById(id);return e?parseFloat(String(e.value).replace(',','.')):NaN};
   const t=num('gt'),d=document.getElementById('gdt').value;if(!(t>0))return toast('Hedef değerini gir');if(!d||d<=td())return toast('Gelecekte bir tarih seç');
   let g;if(gd.k==='kg'){const f=num('gf');if(!(f>20&&t>20&&f!==t))return toast('Kilo değerlerini kontrol et');g={k:'kg',t,f,d,c:td()}}
   else{const n=document.getElementById('gn').value,f=Math.round(bestE(n)*10)/10;if(t<=f)return toast('Hedef şu anki gücünden ('+f+' kg) yüksek olmalı');g={k:'lift',n,t,f,d,c:td()}}
   g.id='g'+Date.now();S().tg.push(g);save();ov(null);toast('Hedef eklendi 🎯');B.render()},
 gdel(d){if(!confirm('Bu hedef silinsin mi?'))return;S().tg.splice(+d.i,1);save();B.render()}
};
