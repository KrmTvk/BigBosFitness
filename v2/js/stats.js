import {S} from './store.js';
import {td,wkStart,addD,e1} from './util.js';
export const trained=()=>{const s=S(),set=new Set(s.log.map(x=>x.d));Object.keys(s.home||{}).forEach(d=>{let n=0;for(const k in s.home[d])n+=s.home[d][k].length;if(n>=6)set.add(d)});(S().cardio||[]).forEach(c=>set.add(c.d));return set};
export const weekDays=(ref=td())=>{const a=wkStart(ref);return Array.from({length:7},(_,i)=>addD(a,i))};
export const lastSets=(n,before)=>{const l=S().log.filter(x=>x.n===n&&x.d<before&&x.t!=='w');if(!l.length)return null;const d=l.reduce((m,x)=>x.d>m?x.d:m,'');return l.filter(x=>x.d===d)};
export const best1rm=(n,before)=>Math.max(0,...S().log.filter(x=>x.n===n&&x.d<before&&x.t!=='w'&&x.w>0).map(x=>e1(x.w,x.r)));
export const homeSets=d=>{const h=(S().home||{})[d]||{};let n=0;for(const k in h)n+=h[k].length;return n};
export const streak=()=>{const t=trained();let d=td(),n=0;if(!t.has(d))d=addD(d,-1);while(t.has(d)){n++;d=addD(d,-1)}return n};
export const weekStats=(ref=td())=>{const w=weekDays(ref),s=S(),L=s.log.filter(x=>w.includes(x.d)&&x.t!=='w'),t=trained();return{days:w.filter(d=>t.has(d)).length,sets:L.length+w.reduce((a,d)=>a+homeSets(d),0),vol:L.reduce((a,x)=>a+x.w*x.r,0)}};
export const prs=()=>{const b={};S().log.forEach(x=>{if(!(x.w>0)||x.t==='w')return;const v=e1(x.w,x.r);if(!b[x.n]||v>b[x.n].v)b[x.n]={v,w:x.w,r:x.r,d:x.d}});return Object.entries(b).map(([n,o])=>({n,...o})).sort((a,b)=>b.v-a.v)};

export const maxStreak=()=>{const a=[...trained()].sort();let m=0,c=0,pv=null;a.forEach(d=>{c=pv&&addD(pv,1)===d?c+1:1;if(c>m)m=c;pv=d});return m};
export const heavyWeeks=()=>{const t=trained(),cnt=w=>weekDays(w).filter(d=>t.has(d)).length;let w=wkStart(td()),n=0;if(cnt(w)<2)w=addD(w,-7);while(cnt(w)>=2&&n<30){n++;w=addD(w,-7)}return n};
