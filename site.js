const el=s=>document.querySelector(s);
const menu=el('#menu'), nav=el('nav'),modal=el('dialog');
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
el('.contact').onclick=e=>{if(modal.showModal){e.preventDefault();modal.showModal()}};
el('dialog .close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()};
async function copy(btn,text){
 let s=btn.querySelector('span'),prev=s.textContent;
 try{await navigator.clipboard.writeText(text);s.textContent='Copied';setTimeout(()=>s.textContent=prev,1600)}
 catch{window.prompt('Copy this text',text)}
}
el('#copyemail').onclick=e=>copy(e.currentTarget,el('dialog a').textContent);
if(el('#archive')){
 const search=el('input'),[kind,year]=document.querySelectorAll('select');
 const rows=[...document.querySelectorAll('#archive li')];
 const norm=str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 rows.forEach(li=>{
   const citation=li.lastChild.firstChild.parentNode;
   const text=citation.textContent.replace(/ Copy$/,'').trim();
   li.querySelector('button').onclick=e=>copy(e.currentTarget,text);
   li.dataset.search=norm(text);
 });
 function filter(){
   let n=0;
   const terms=norm(search.value.trim()).split(/\s+/);
   rows.forEach(li=>{
    let x=li.dataset;
    li.hidden=!!((kind.value&&x.type!==kind.value)||(year.value&&x.year!==year.value)||!terms.every(t=>x.search.includes(t)));
    if(!li.hidden)n++;
   });
   el('#count').textContent=n?n+' publication'+(n===1?'':'s'):'No publications match your filters. Try another title, author, or year.';
 }
 [search,kind,year].forEach(c=>c.oninput=filter);
 el('#clear').onclick=()=>{search.value=kind.value=year.value='';filter();search.focus()};
 window.addEventListener('pageshow',filter);
}
