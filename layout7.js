(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 document.querySelectorAll('.go7').forEach(b=>b.onclick=()=>b.closest('section').nextElementSibling?.scrollIntoView({behavior:reduced?'instant':'smooth'}))
 for(const wrap of document.querySelectorAll('[data-deck]')){
  const cards=[...wrap.querySelectorAll(':scope>article')];let n=0
  const to=j=>{n=(j+cards.length)%cards.length;cards.forEach((c,i)=>{c.classList.toggle('show7',n===i);c.inert=n!==i})}
  to(0);wrap.querySelectorAll('.deck-controls button').forEach((b,i)=>b.onclick=()=>to(n+(i?1:-1)))
  if(!reduced)setInterval(()=>{if(!document.hidden&&!wrap.matches(':hover,:focus-within'))to(n+1)},6200)
 }
})();
document.querySelectorAll('.ictabs7').forEach(t=>{
 const b=[...t.querySelectorAll('button')],p=t.querySelectorAll('article')
 b.forEach((x,i)=>x.onclick=()=>b.forEach((y,j)=>{y.setAttribute('aria-pressed',i===j);p[j].hidden=i!==j}))
})
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){item.target.classList.remove('wait7');observer.unobserve(item.target)}},{rootMargin:'0px 0px 5% 0px'})
 for(const x of document.querySelectorAll('.kaz7 .vertical-card,.icstep7,.icoffset7,.icbenefit7,.iccontact7,.icstore7,.mvpair7,.klfocus7')){
  if(x.getBoundingClientRect().top>innerHeight){x.classList.add('wait7');observer.observe(x)}
 }
 addEventListener('beforeprint',()=>document.querySelectorAll('.wait7').forEach(x=>x.classList.remove('wait7')))
}
