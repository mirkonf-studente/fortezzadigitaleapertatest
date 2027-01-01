(()=>{const q=s=>document.querySelector(s),title=q('#subT'),arch=q('#arch'),ed=q('#ed');let section='';
const update=()=>{const now=q('#journey [aria-current]');title.textContent=section||(now?now.getAttribute('aria-label'):'Serenissima')};
new MutationObserver(update).observe(q('#journey'),{subtree:true,attributes:true});
const seen=new IntersectionObserver(list=>{list.forEach(e=>{if(e.isIntersecting)section=e.target.dataset.t;else if(section===e.target.dataset.t&&e.boundingClientRect.top>0)section=''});update()},{rootMargin:'-20% 0px -70% 0px'});
ed.querySelectorAll('section[data-t]').forEach(s=>seen.observe(s));
document.querySelectorAll('[data-scroll]').forEach(b=>b.onclick=()=>arch.scrollBy({left:b.dataset.scroll*arch.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));update()})();
