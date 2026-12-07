// Hevy / Strong CSV aktarma
const MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function rows(t){const dl=(t.split('\n')[0].match(/;/g)||[]).length>(t.split('\n')[0].match(/,/g)||[]).length?';':',',out=[];let r=[],c='',q=false;t=t.replace(/^﻿/,'');
  for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===dl){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.some(x=>x!==''))out.push(r);r=[]}else c+=ch}
  r.push(c);if(r.some(x=>x!==''))out.push(r);return out}
const dt=s=>{s=String(s||'').trim();let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[1]+'-'+m[2]+'-'+m[3];m=s.match(/^(\d{1,2})\s+([A-Za-z]{3})\w*\s+(\d{4})/);if(m&&MON[m[2].toLowerCase()])return m[3]+'-'+String(MON[m[2].toLowerCase()]).padStart(2,'0')+'-'+m[1].padStart(2,'0');m=s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');return null};
const num=v=>{const n=parseFloat(String(v||'').replace(',','.'));return isNaN(n)?0:n};
export function importCsv(text){
  const R=rows(text);if(R.length<2)return{log:[],plan:null,body:[],sets:0,days:0};
  const H=R[0].map(h=>h.trim().toLowerCase()),ix=(...k)=>{for(const x of k){const i=H.indexOf(x);if(i>=0)return i}return -1};
  const cD=ix('start_time','date'),cN=ix('exercise_title','exercise name'),cW=ix('weight_kg','weight'),cR=ix('reps'),cT=ix('set_type','set order');
  if(cD<0||cN<0||cR<0)throw new Error('format');
  const cnt={},log=[],days=new Set();
  R.slice(1).forEach(r=>{const d=dt(r[cD]),n=(r[cN]||'').trim(),reps=Math.round(num(r[cR])),st=String(r[cT]||'').trim().toLowerCase();
    if(!d||!n||st==='rest timer'||reps<=0)return;
    const k=d+'|'+n,i=cnt[k]||0;cnt[k]=i+1;const o={d,n,i,w:cW>=0?num(r[cW]):0,r:reps};
    if(st==='warmup'||st==='w')o.t='w';else if(st==='failure')o.t='f';
    log.push(o);days.add(d)});
  return{log,plan:null,body:[],sets:log.length,days:days.size}}
