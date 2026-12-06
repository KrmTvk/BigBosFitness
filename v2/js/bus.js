export const B={render:()=>{},tab:'today',go:null};
export const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
export const ov=(html)=>{const o=document.getElementById('ov');if(html==null){o.classList.remove('on');o.innerHTML='';return}o.innerHTML=html;o.classList.add('on')};
