// Veri deposu: IndexedDB (ana) + localStorage (yedek kopya)
const DB='bbf3',ST='kv';
let db=null,state=null,timer=null;
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const idbGet=k=>new Promise(res=>{try{const t=db.transaction(ST).objectStore(ST).get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>res(null)}catch(e){res(null)}});
const idbPut=(k,v)=>{try{db.transaction(ST,'readwrite').objectStore(ST).put(v,k)}catch(e){}};
export const defaults=()=>({v:3,prof:{name:'',wt:0,goal:'kas'},goals:{wg:4,kcal:2500,prot:140,water:8,rest:90,bar:20},plan:null,log:[],done:{},body:[],water:{},food:{},home:{},hml:'o',lbk:0,cardio:[],meas:[],bdg:{},wc:{},notes:{},dur:{},cf:[],th:'d',first:Date.now()});
export async function load(){
  try{db=await Promise.race([idb(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('idb timeout')),1500))]);state=await Promise.race([idbGet('state'),new Promise(res=>setTimeout(()=>res(null),1500))])}catch(e){db=null}
  if(!state){try{state=JSON.parse(localStorage.getItem('bbf3')||'null')}catch(e){state=null}}
  state=norm(state||{});
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  return state}
export const S=()=>state;
export function save(){clearTimeout(timer);timer=setTimeout(flush,120)}
export function flush(){if(!state)return;if(db)idbPut('state',JSON.parse(JSON.stringify(state)));try{localStorage.setItem('bbf3',JSON.stringify(state))}catch(e){}}
function norm(o){const d=defaults(),r=Object.assign(d,o);r.goals=Object.assign(defaults().goals,o.goals||{});return r}
export function replace(o){state=norm(o);flush()}
let PH=[];
export const P=()=>PH;
export async function loadPhotos(){try{if(db)PH=(await Promise.race([idbGet('photos'),new Promise(res=>setTimeout(()=>res(null),1500))]))||[]}catch(e){PH=[]}}
export function setPhotos(a){PH=a;if(db)idbPut('photos',PH.slice())}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
