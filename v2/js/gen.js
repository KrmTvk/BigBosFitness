import {LIB} from './data.js';
// LIB satırı: [grup, ad, ağırlık metni, bileşik?]
const byG=g=>LIB.filter(x=>x[0]===g);
const wnum=t=>{const m=String(t||'').match(/(\d+(?:[.,]\d+)?)\s*(?:-\s*(\d+(?:[.,]\d+)?))?\s*kg/);return m?(v=>v>0?Math.max(2.5,Math.round(v/2.5)*2.5):0)(parseFloat(m[1].replace(',','.'))):0};
const TPL={
 push:{t:'İtiş · Göğüs, Omuz, Arka Kol',g:[['goğ',2],['omz',1],['tri',2]]},
 pull:{t:'Çekiş · Sırt, Pazı',g:[['sır',2],['trp',1],['bic',2],['krk',1]]},
 legs:{t:'Bacak · Kalça, Baldır',g:[['bac',3],['kal',1],['bal',1]]},
 upper:{t:'Üst Vücut',g:[['goğ',1],['sır',2],['omz',1],['bic',1],['tri',1]]},
 lower:{t:'Alt Vücut + Karın',g:[['bac',2],['kal',1],['bal',1],['kar',1]]},
 full:{t:'Tüm Vücut',g:[['goğ',1],['sır',1],['bac',1],['omz',1],['kar',1]]},
 core:{t:'Karın + Yan Karın',g:[['kar',3],['yan',2],['bel',1]]},
 arms:{t:'Kol · Pazı, Arka Kol, Ön Kol',g:[['bic',2],['tri',2],['önk',1]]},
 chest:{t:'Göğüs + Arka Kol',g:[['goğ',3],['tri',2]]},
 back:{t:'Sırt + Pazı',g:[['sır',3],['bic',2],['trp',1]]},
 shoulder:{t:'Omuz + Karın',g:[['omz',3],['trp',1],['kar',2]]},
 glute:{t:'Kalça + Bacak',g:[['kal',2],['bac',2],['kly',1],['icb',1]]}};
const SPLITS={
 2:['full','full'],3:['push','pull','legs'],4:['upper','lower','upper','lower'],
 5:['push','pull','legs','upper','core'],6:['push','pull','legs','push','pull','legs'],
 1:['full'],7:['push','pull','legs','upper','lower','core','arms']};
const FOCUS={karin:['core','upper','core','lower','core'],kalca:['glute','upper','glute','core','glute'],sirt:['back','legs','back','shoulder','back'],kol:['arms','legs','arms','chest','arms']};
function pick(g,n,seed,used){const a=byG(g).slice().sort((x,y)=>y[3]-x[3]);const out=[];for(let i=0;i<a.length&&out.length<n;i++){const x=a[(i+seed)%a.length];if(!used.has(x[1])){used.add(x[1]);out.push(x)}}return out}
export function generate(days,goal,focus){
  const n=days.length||3,seq=focus&&FOCUS[focus]?FOCUS[focus]:SPLITS[Math.min(7,Math.max(1,n))];
  const plan=Array(7).fill(null);let sd=Math.floor(Math.random()*5);
  days.slice().sort((a,b)=>a-b).forEach((di,k)=>{
    const key=seq[k%seq.length],tp=TPL[key],used=new Set(),ex=[];
    tp.g.forEach(([g,c])=>pick(g,c,sd+k,used).forEach(x=>{
      const comp=x[3]===1,reps=goal==='yag'?(comp?'12':'15'):goal==='form'?'12':(comp?'8-10':'10-12'),s=goal==='kas'&&comp?4:3;
      ex.push({n:x[1],g:x[0],s,r:reps,w:wnum(x[2])})}));
    plan[di]={t:tp.t,ex}});
  return plan}
export const groupOf=n=>{const x=LIB.find(l=>l[1]===n);return x?x[0]:null};
export const libFor=g=>byG(g);
