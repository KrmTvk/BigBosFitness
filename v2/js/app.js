import {load,loadPhotos,S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {ico,I} from './util.js';
import * as today from './today.js';
import * as prog from './program.js';
import * as chart from './progress.js';
import * as food from './nutrition.js';
import * as me from './me.js';
import * as more from './more.js';
import * as coach from './coach.js';
import * as report from './report.js';
import * as extra from './extra.js';
import {zoom,missing} from './exdb.js';
const TABS=[['today','Bugün',I.today,today],['fit','Fitness',I.dumb,{view:today.fitView}],['home','Ev',I.home,{view:prog.homeView}],['prog','Program',I.prog,prog],['chart','Gelişim',I.chart,chart],['me','Ben',I.me,me]];
const ACT={today:today.actions,prog:prog.actions,home:prog.home,prog2:chart.actions,food:food.actions,me:me.actions,x:Object.assign({},more.actions,extra.actions),c:coach.actions,r:report.actions,nav:{go(d){B.tab=d.t;if(d.home)window.scrollTo(0,0);B.render();window.scrollTo(0,0)}}};
const INP={food:food.inputs,me:me.inputs,x:more.inputs};
let lt=null;
function render(){const T=TABS.find(x=>x[0]===B.tab)||TABS[0];try{document.getElementById('main').innerHTML=T[3].view()}catch(e){document.getElementById('main').innerHTML='<div class="card">Bir hata oluştu: '+e.message+'</div>';console.error(e)}
  document.getElementById('main').className=lt!==B.tab?'an':'';lt=B.tab;
  document.getElementById('nav').innerHTML=TABS.map(t=>`<button class="${t[0]===B.tab?'on':''}" data-a="nav.go" data-t="${t[0]}">${ico(t[2])}<span>${t[1]}</span></button>`).join('')}
const hdr=c=>{if(c.dataset.a)return null;const f=c.firstElementChild;if(!f||c.children.length<2)return null;if(f.tagName==='H2'||f.querySelector('h2,.kick'))return f;return f.innerText.trim().length<60?f:null};
const clk=(c,h)=>B.tab+'|'+h.innerText.trim().slice(0,40);
function fold(){const s=S();if(!s.cl)s.cl={};document.querySelectorAll('#main .card').forEach(c=>{const h=hdr(c);if(!h)return;h.classList.add('fh');if(h.tagName!=='H2'){c.classList.add('fx');if(!h.querySelector(':scope>.cv')){const v=document.createElement('span');v.className='cv';v.textContent='⌃';h.appendChild(v)}}if(s.cl[clk(c,h)])c.classList.add('cl')})}
document.addEventListener('click',e=>{const h=e.target.closest('#main .card > .fh');if(!h||e.target.closest('[data-a],button,a,input,label'))return;const c=h.parentNode,s=S();if(!s.cl)s.cl={};const k=clk(c,h);c.classList.toggle('cl');if(c.classList.contains('cl'))s.cl[k]=1;else delete s.cl[k];save()});
B.render=function(){render();fold()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const [m,f]=t.dataset.a.split('.'),fn=ACT[m]&&ACT[m][f];if(fn){e.preventDefault();fn(t.dataset,t,e)}});
document.addEventListener('click',e=>{const g=e.target.closest('.exg');if(g&&!g.classList.contains('big'))zoom(g)});
document.addEventListener('input',e=>{const t=e.target.closest('[data-i]');if(!t||!t.dataset.i.includes('.'))return;const [m,f]=t.dataset.i.split('.'),fn=INP[m]&&INP[m][f];if(fn)fn(t)});
document.addEventListener('change',e=>{const t=e.target.closest('[data-i]');if(!t||t.type!=='file')return;const [m,f]=t.dataset.i.split('.'),fn=INP[m]&&INP[m][f];if(fn)fn(t)});
await load();await loadPhotos();me.applyTheme();
// ilk açılış: eski uygulamadan veri varsa kullanıcıya haber ver
B.render();
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}});
  navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()});setInterval(()=>r.update(),6e5)}).catch(()=>{})}
window.__bbf={S,render};
