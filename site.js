(function(){
const R=document.body.dataset.root||"";
const IDX=[{"t": "Why physical AI must be interpretable", "k": "paper", "h": "writing/why-physical-ai-must-be-interpretable.html"}, {"t": "Inside World Model Lens", "k": "post", "h": "writing/inside-world-model-lens.html"}, {"t": "One Lens, Many Worlds: A Capability-Typed Interface for World-Model Interpretability", "k": "paper", "h": "https://arxiv.org/abs/2606.09936"}, {"t": "Research agenda: a world model for markets", "k": "agenda", "h": "research/finance.html"}, {"t": "Research agenda: a safety and monitoring layer for physical AI", "k": "agenda", "h": "research/physical-ai.html"}, {"t": "Proposal: public ratings for physical AI models", "k": "agenda", "h": "research/ratings.html"}, {"t": "Research", "k": "page", "h": "research.html"}, {"t": "Finance", "k": "research area", "h": "research/finance.html"}, {"t": "Physical AI", "k": "research area", "h": "research/physical-ai.html"}, {"t": "Ratings", "k": "research area", "h": "research/ratings.html"}, {"t": "World Model Lens", "k": "toolkit", "h": "research.html#lens"}, {"t": "About Almagest", "k": "page", "h": "about.html"}, {"t": "Team", "k": "about", "h": "about.html"}, {"t": "Contact", "k": "about", "h": "about.html#contact"}, {"t": "Partners", "k": "page", "h": "partners.html"}, {"t": "Design partnership", "k": "partners", "h": "partners.html?interest=physical"}, {"t": "Work with us", "k": "partners", "h": "partners.html"}];
const go=h=>/^https?:/.test(h)?h:R+h;

/* search */
const q=document.getElementById('q'),box=document.getElementById('qr');
if(q&&box){
  let sel=-1;
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const draw=()=>{
    const v=q.value.trim().toLowerCase();
    if(!v){box.classList.remove('on');return}
    const words=v.split(/\s+/);
    const hits=IDX.filter(i=>words.every(w=>(i.t+' '+i.k).toLowerCase().includes(w))).slice(0,7);
    sel=hits.length?0:-1;
    box.innerHTML=hits.length?hits.map((i,n)=>`<a href="${go(i.h)}"${/^https?:/.test(i.h)?' target="_blank" rel="noopener"':''} class="${n===0?'sel':''}"><span>${esc(i.k)}</span><b>${esc(i.t)}</b></a>`).join(''):'<p>No results for “'+esc(q.value)+'”.</p>';
    box.classList.add('on');
  };
  q.addEventListener('input',draw);
  q.addEventListener('focus',draw);
  q.addEventListener('keydown',e=>{
    const a=[...box.querySelectorAll('a')];
    if(e.key==='Escape'){q.blur();box.classList.remove('on');return}
    if(!a.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,n)=>x.classList.toggle('sel',n===sel))}
    if(e.key==='Enter'&&sel>=0){e.preventDefault();a[sel].click()}
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.search'))box.classList.remove('on')});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
}

/* writing filters: type tabs + ?topic= */
const wl=document.getElementById('wl');
if(wl){
  const tabs=[...wl.querySelectorAll('.tabs button')],rows=[...wl.querySelectorAll('.row')];
  const topic=new URLSearchParams(location.search).get('topic');
  let ty='all';
  const tn=document.getElementById('tn');
  if(topic){tn.hidden=false;tn.innerHTML='Topic: <b>'+topic.replace(/[<>&]/g,'')+'</b> · <a href="writing.html">Clear</a>';
    document.querySelectorAll('.side .chip').forEach(c=>{if(c.textContent===topic)c.classList.add('on')})}
  const apply=()=>{let n=0;rows.forEach(r=>{const ok=(ty==='all'||r.dataset.ty===ty)&&(!topic||r.dataset.tags.split('|').includes(topic));r.hidden=!ok;r.classList.remove('last');if(ok)n++});const vis=rows.filter(r=>!r.hidden);if(vis.length)vis[vis.length-1].classList.add('last');
    document.getElementById('empty').style.display=n?'none':'block'};
  tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('on',x===b));ty=b.dataset.f;apply()}));
  apply();
}

/* article contents: highlight the section in view */
const toc=[...document.querySelectorAll('.toc a.t')];
if(toc.length&&'IntersectionObserver' in window){
  const map=new Map(toc.map(a=>[a.getAttribute('href').slice(1),a]));
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){toc.forEach(a=>a.classList.remove('on'));const a=map.get(e.target.id);if(a)a.classList.add('on')}})},{rootMargin:'-80px 0px -70% 0px'});
  map.forEach((a,id)=>{const h=document.getElementById(id);if(h)io.observe(h)});
}
})();
