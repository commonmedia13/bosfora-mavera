// Mavera haberler sayfası: tür, yıl ve başlık süzgeci
document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.querySelector('.v8-filter');if(!bar)return
  const cards=[...document.querySelectorAll('.v8-grid.news article')]
  const yil=document.getElementById('v8yil'),ara=document.getElementById('v8ara')
  let tur='hepsi'
  const uygula=()=>{const y=yil?yil.value:'',q=(ara?ara.value:'').trim().toLocaleLowerCase('tr')
    cards.forEach(c=>{const t=c.querySelector('time'),h=c.querySelector('h5,h3')
      c.hidden=!((tur==='hepsi'||c.dataset.tur===tur)&&(!y||(t&&t.textContent.includes(y)))&&(!q||(h&&h.textContent.toLocaleLowerCase('tr').includes(q))))})}
  bar.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return
    bar.querySelectorAll('button[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));tur=b.dataset.f;uygula()})
  if(yil)yil.addEventListener('change',uygula)
  if(ara)ara.addEventListener('input',uygula)
})
