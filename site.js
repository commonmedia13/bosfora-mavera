const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)]
const norm=x=>x.toLocaleLowerCase("tr-TR").replaceAll("ı","i").normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const d=$("dialog"),q=$("input",d)
all('.burger,.find').forEach(b=>b.onclick=()=>{q.value='';q.oninput();d.showModal();if(b.matches('.find'))q.focus()})
$('.close',d).onclick=()=>d.close()
d.onclick=e=>{if(e.target===d && e.clientX<d.getBoundingClientRect().left)d.close()}
q.oninput=()=>{all('.results a').forEach(a=>a.hidden=!norm(a.innerText||a.textContent).includes(norm(q.value.trim())));$('output',d).textContent=$('.results a:not([hidden])')?'':'Eşleşen sayfa bulunamadı.'}
q.onkeydown=e=>{if(e.key==='Enter')$('.results a:not([hidden])')?.click()}
$('.notice button')?.addEventListener('click',()=>$('.notice').remove())
all('.slides,.tabs').forEach(s=>{
 const panels=all('[data-panel]',s),buttons=all('[data-tab]',s)
 let at=0,timer
 function move(n){at=(n+panels.length)%panels.length;panels.forEach((el,j)=>{el.hidden=at!==j;el.classList.toggle('selected',at===j)});buttons.forEach((b,j)=>{b.classList.toggle('current',j===at);b.setAttribute('aria-pressed',j===at)})}
 const change=n=>{clearInterval(timer);move(n)}
 buttons.forEach((b,i)=>{b.onclick=()=>change(i);b.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches)change(i)}})
 all('[data-step]',s).forEach(b=>b.onclick=()=>change(at+Number(b.dataset.step)))
 let start=0;s.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});s.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>75)change(at-Math.sign(dx))},{passive:true})
 move(0);if(s.dataset.auto&&!reduced)timer=setInterval(()=>{if(!document.hidden&&!s.matches(':focus-within')&&s.getBoundingClientRect().bottom>0)move(at+1)},7000)
 s.addEventListener('click',e=>{if(e.target.closest('.pause'))clearInterval(timer)})
})
function play(v,run){
 const b=$(':scope > .pause',v.parentElement)
 if(run){v.muted=true;v.play().catch(()=>{})}else v.pause()
 if(b){b.textContent=run?'Ⅱ':'▶';b.setAttribute('aria-label',run?'Videoyu duraklat':'Videoyu oynat')}
}
const observer=new IntersectionObserver(ents=>ents.forEach(({target:v,isIntersecting:visible})=>play(v,visible&&!v.hold)),{threshold:0.08})
all('video').forEach(v=>{v.hold=reduced;observer.observe(v);let b=$(':scope > .pause',v.parentElement);if(b)b.onclick=e=>{e.preventDefault();v.hold=!v.paused;play(v,!v.hold)}})
const box=$('.stationbox')
if(box){
 const inp=$('input',box),sel=$('select',box),rows=all('.station'),pins=all('.pin')
 inp.oninput=sel.onchange=()=>{let n=0;rows.forEach((r,j)=>{r.hidden=(sel.value&&sel.value!==r.dataset.ilce)||!norm(r.textContent).includes(norm(inp.value.trim()));if(!r.hidden)n++;if(pins[j])pins[j].hidden=r.hidden});$('output',box).textContent=n?n+' istasyon':'Sonuç bulunamadı';all('.on',box).forEach(e=>e.classList.remove('on'))}
 inp.oninput();all('[data-select]').forEach(b=>b.onclick=()=>{const j=+b.dataset.select;[...pins,...rows].forEach(e=>e.classList.toggle('on',e===pins[j]||e===rows[j]));if(b.matches('.pin'))rows[j].scrollIntoView({block:'nearest'});else if(pins[j])pins[j].focus({preventScroll:true})})
}
const form=$('form')
if(form){
 const key=location.hash.slice(1),link=all('.results a').find(x=>x.getAttribute('href')===key+'.html')
 if(link)form.elements.konu.value=link.textContent
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);const uri='mailto:'+form.dataset.mail+'?subject='+encodeURIComponent(f.get("konu"))+'&body='+encodeURIComponent(f.get('mesaj')+'\n\n'+f.get('ad')+'\n'+f.get('mail'));$('output',form).textContent='E-posta uygulamanız açılmazsa doğrudan '+form.dataset.mail+' adresine yazabilirsiniz.';location.href=uri}
}

const head=$('header'),note=$('.notice')
function noteH(){document.documentElement.style.setProperty('--notice',(note?.offsetHeight||0)+'px')}
noteH();addEventListener('resize',noteH);$('.notice button')?.addEventListener('click',noteH)
let lastScroll=0,waiting=false
function fixHead(){
 const y=scrollY
 if(!document.body.matches('.s4,.s0')){
 head.classList.toggle('scrolled',y>110)
 if(Math.abs(y-lastScroll)>3)head.classList.toggle('away',y>195&&y>lastScroll&&!head.matches(':focus-within'))
 }
 lastScroll=y;waiting=false
}
addEventListener('scroll',()=>{if(!waiting){waiting=true;requestAnimationFrame(fixHead)}},{passive:true})
fixHead()
all('.rail').forEach(r=>{
 const t=$('.track',r),ch=[...t.children],big=r.classList.contains('showcase'),o=$('output',r)
 let i=0
 function draw(n){
 const stride=ch[1]?ch[1].offsetLeft-ch[0].offsetLeft:0
 const count=big?ch.length:stride?Math.max(1,Math.ceil((t.scrollWidth-t.clientWidth-2)/stride)+1):1
 i=(n+count)%count
 all('[data-dir]',r).forEach(b=>b.disabled=count===1)
 if(big){ch.forEach((el,j)=>{el.classList.toggle('showing',i===j);el.style.transform='translateX('+(-stride*i)+'px)';el.tabIndex=i===j?0:-1})}
 else t.scrollTo({left:stride*i,behavior:reduced?'instant':'smooth'})
 o.textContent=(i+1)+' — '+ch.length
 }
 draw(0);all('[data-dir]',r).forEach(b=>b.onclick=()=>{
 const dir=Number(b.dataset.dir)
 draw(i+dir)})
 if(big){let x=0;t.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});t.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>42)draw(i+Math.sign(dx))},{passive:true});addEventListener('resize',()=>draw(i))}
 else {let delay;t.onscroll=()=>{clearTimeout(delay);delay=setTimeout(()=>{if(ch.length<2)return;const step=ch[1].offsetLeft-ch[0].offsetLeft;if(!step)return;i=t.scrollLeft+t.clientWidth>=t.scrollWidth-3?Math.ceil((t.scrollWidth-t.clientWidth-2)/step):Math.round(t.scrollLeft/step);i=Math.max(i,0);o.textContent=(i+1)+' — '+ch.length},120)};addEventListener('resize',()=>draw(i))}
})
const ms=$('.tiles')
if(ms){
 const small=matchMedia('(max-width:740px)'),tiles=all(':scope > a',ms),dots=all('[data-jump]'),order=$('.mv-order'),pause=new Set()
 let index=0,last=performance.now(),elapsed=0,raf=0,settle
 function tick(t){
  if(!small.matches||reduced)return
  if(!pause.size&&!document.hidden)elapsed+=Math.min(t-last,100)
  last=t
  if(elapsed>=7000)show(index+1,true)
  dots[index]?.style.setProperty('--pct',elapsed/70+'%')
  raf=requestAnimationFrame(tick)
 }
 function show(j,scroll){
  index=(j+tiles.length)%tiles.length
  tiles.forEach((a,k)=>a.classList.toggle('expanded',index===k))
  if(!small.matches)return
  elapsed=0
  dots.forEach((e,i)=>{e.setAttribute('aria-pressed',String(index===i));e.style.setProperty('--pct','0%')})
  order.textContent=(index+1)+' / '+tiles.length
  if(scroll)ms.scrollTo({left:tiles[index].offsetLeft-tiles[0].offsetLeft,behavior:reduced?'instant':'smooth'})
 }
 function init(){
  cancelAnimationFrame(raf);pause.clear()
  show(small.matches?0:1,false)
  ms.scrollLeft=0
  if(small.matches&&!reduced){last=performance.now();raf=requestAnimationFrame(tick)}
 }
 init();small.addEventListener('change',init)
 tiles.forEach((e,j)=>{
  e.onmouseenter=()=>{if(!small.matches)show(j,false)}
  e.onfocus=()=>show(j,true)
 })
 ms.addEventListener('mouseleave',()=>{if(!small.matches&&!ms.matches(':focus-within'))show(1,false)})
 ms.onscroll=()=>{if(!small.matches)return;clearTimeout(settle);settle=setTimeout(()=>{let n=Math.round(ms.scrollLeft/(tiles[1].offsetLeft-tiles[0].offsetLeft));if(n!==index)show(n,false)},100)}
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting)pause.delete('out');else pause.add('out')})
 io.observe(ms)
 ms.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause.add('pointer')})
 ms.addEventListener('pointerleave',()=>pause.delete('pointer'))
 ms.addEventListener('touchstart',()=>pause.add('touch'),{passive:true})
 for(const evt of ['touchend','touchcancel'])ms.addEventListener(evt,()=>pause.delete('touch'),{passive:true})
 ms.addEventListener('focusin',()=>pause.add('focus'))
 ms.addEventListener('focusout',()=>pause.delete('focus'))
 all('[data-tile]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.tile),true))
 dots.forEach((b,j)=>b.onclick=()=>show(j,true))
}

if($('#rate'))$('#rate').onchange=e=>all('[data-rate]').forEach(x=>x.hidden=e.target.value!=='*'&&x.dataset.rate!==e.target.value)
if($('.projectfilter')){
 const f=$('.projectfilter'),[place,status,capacity]=all('select',f),input=$('input',f),list=$('.projectcards'),geo=$('.nxmap .map')
 list.hidden=true
 const tog=$('.switch button');tog.onclick=()=>{geo.hidden=!geo.hidden;list.hidden=!geo.hidden;tog.textContent=geo.hidden?'← Haritayı göster':'Listeyi göster →'}
 function refresh(){let c=0;all('a',list).forEach((el,i)=>{
 const ok=(!place.value||el.href.includes(place.value))&&(!capacity.selectedIndex||i===capacity.selectedIndex-1)&&norm(el.textContent).includes(norm(input.value.trim()))
 el.hidden=!ok;all('a',geo)[i].hidden=!ok;if(ok)c++})
 $('.switch output').textContent=c?c+' proje':'Eşleşme bulunamadı'}
 f.oninput=refresh;f.onchange=refresh
}
if($('.solar-map'))$('.solar-map').onchange=()=>{const any=all('.solar-map input').every(x=>x.checked);$('.solar-map .map a').hidden=!any;$('.solar-map output').textContent=any?'1 proje':'Sonuç bulunamadı'}
if($('.servicefilter'))$('.servicefilter input').oninput=e=>{all('.servicefilter a').forEach(a=>a.hidden=!norm(a.innerText||a.textContent).includes(norm(e.target.value)));$('.servicefilter output').textContent=all('.servicefilter a:not([hidden])').length+' hizmet'}
if(!reduced){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const node=e.target;node.classList.add('in');reveal.unobserve(node);if(node.dataset.num&&/^\d+$/.test(node.dataset.num)){let n=+node.dataset.num,start=performance.now();function step(t){let a=Math.min(1,Math.max(0,(t-start)/1550));node.textContent=Math.round(n*(1-(1-a)**3));if(a<1)requestAnimationFrame(step)}requestAnimationFrame(step)}}}),{rootMargin:'0px 0px -3% 0px'})
 all('.section>h2,.section.duo>div,.section.duo>figure,.cells>a,.reading,.track>div,.statement>div,.bh-intro>div,.s5 .khead,.map,[data-num]').forEach((e,j)=>{if(e.getBoundingClientRect().top<innerHeight&&!e.dataset.num)return;e.classList.add('incoming');e.style.setProperty('--lag',e.parentElement.matches('.track,.cells')?((j%3)*.1)+'s':'0s');reveal.observe(e)})
 const intro=$('.k-intro figure')
 if(intro&&window.scrollY<10){const rc=intro.getBoundingClientRect(),factor=Math.max(innerWidth/rc.width,innerHeight/rc.height)
 const first='translate(0,'+(-rc.y)+'px) scale('+factor+')'
 intro.style.transformOrigin='center top';intro.animate([{transform:first,borderRadius:'0px',offset:0},{transform:first,borderRadius:'0px',offset:.5},{transform:'none',borderRadius:'18px'}],{duration:3900,easing:'cubic-bezier(.6,0,.2,1)'})
 const word=$('.kstart');word.style.zIndex='3';word.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,offset:.32},{opacity:1,offset:.65},{opacity:0,transform:'none'}],{duration:1900})
 const skip=()=>{if(scrollY>55){intro.getAnimations().forEach(a=>a.finish());word.getAnimations().forEach(a=>a.finish());removeEventListener('scroll',skip)}};addEventListener('scroll',skip,{passive:true})
 }
}

all('[data-topic]').forEach(b=>b.onclick=()=>{all('[data-topic]').forEach(x=>x.classList.toggle('current',x===b));all('.imags .cells a').forEach((a,i)=>a.hidden=b.dataset.topic!==''&&(i<2?1:2)!==Number(b.dataset.topic))})

if($('#kh')){
 const body=document.body, panels=all('.khpanel'),triggers=all('[data-open]'),mobile=()=>innerWidth<=991
 let showing='',last,previousY=scrollY
 function display(name,trigger){
   if(name===showing)name=''
   if(!showing&&trigger)last=trigger
   showing=name
   body.classList.toggle('kopen',!!name)
   triggers.forEach(x=>x.setAttribute('aria-expanded',String(x.dataset.open===name||(mobile()&&x.dataset.open==='mobil'&&!!name&&name!=='ara'))))
   panels.forEach(p=>{let open=p.id===name;p.classList.toggle('is-open',open);p.inert=!open;if(open)p.scrollTop=0})
   $('main').inert=!!name;$('footer').inert=!!name
   if(name==='ara'){const el=$('#ara input');el.value='';el.oninput();el.focus({preventScroll:true})}
   if(!name){last?.focus({preventScroll:true});last=null}
 }
 triggers.forEach(t=>t.onclick=()=>display(t.dataset.open==='mobil'&&showing&&showing!=='ara'?'':t.dataset.open,t))
 all('[data-dismiss],.khblur').forEach(b=>b.onclick=()=>display(''))
 all('[data-back]').forEach(b=>b.onclick=()=>display('mobil'))
 panels.forEach(p=>{p.inert=true;p.onclick=e=>{if(e.target===p)display('')}})
 addEventListener('keydown',e=>{
  if(!showing)return
  if(e.key==='Escape')display('')
  if(e.key==='Tab'){const els=all('#kh a,#kh button,.khpanel.is-open a,.khpanel.is-open button,.khpanel.is-open input').filter(x=>x.offsetWidth&&!x.closest('[hidden]'));if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}
 })
 const el=$('#ara input'),matches=$('.khresults')
 el.oninput=()=>{const s=norm(el.value.trim());$('.khfrequent').hidden=!!s;matches.hidden=!s;all('a',matches).forEach(a=>a.hidden=!norm(a.textContent).includes(s));$('output',matches).textContent=$('a:not([hidden])',matches)?'':'Eşleşen sayfa bulunamadı.'}
 el.onkeydown=e=>{if(e.key==='Enter')$('.run').click()}
 $('.run').onclick=()=>{if(el.value.trim())$('a:not([hidden])',matches)?.click();else el.focus()}
 function roll(){let y=Math.max(0,scrollY);body.classList.toggle('kscrolled',y>10);if(Math.abs(y-previousY)>2||!y)body.classList.toggle('kdown',y>head.offsetHeight&&y>previousY&&!showing&&!head.matches(':focus-visible'));previousY=y}
 addEventListener('scroll',roll,{passive:true});roll()
 matchMedia('(max-width:991px)').addEventListener('change',()=>display(''))
 all('.kh-arrow').forEach(b=>b.onclick=()=>b.closest('section').nextElementSibling?.scrollIntoView({behavior:reduced?'instant':'smooth'}))
 all('[data-year]').forEach(b=>b.onclick=()=>{all('[data-year]').forEach(t=>t.classList.toggle('current',t===b));all('[data-story]').forEach(x=>x.hidden=x.dataset.story!==b.dataset.year)})
 $('[data-year]')?.click()
}

all('.serviceChips button').forEach((t,i)=>t.onclick=()=>{let field=$('.servicefilter input');field.value=i?t.textContent:'';field.dispatchEvent(new Event('input'));all('.serviceChips button').forEach(b=>b.classList.toggle('on',b===t))})
if(!$('#kh')){
 const items=all('header .navitem:has(.drop)')
 const reset=()=>items.forEach(item=>{item.classList.remove('expanded');$('a',item).setAttribute('aria-expanded','false')})
 items.forEach(item=>{
  const trigger=$('a',item)
  trigger.onclick=e=>{if(!item.classList.contains('expanded')&&(matchMedia('(hover:none)').matches||document.body.matches('.s1,.s5')||e.detail===0)){e.preventDefault();reset();item.classList.add('expanded');trigger.setAttribute('aria-expanded','true')}}
  item.onmouseleave=()=>{if(!item.matches(':focus-within'))reset()}
 })
 addEventListener('pointerdown',e=>{if(!e.target.closest('.navitem'))reset()})
 addEventListener('keydown',e=>{if(e.key==='Escape'){reset();document.activeElement.blur()}})
}

if(!$('#kh')){
 const kind=Number(document.body.className[1])
 const clean=x=>{const a=x.cloneNode(true);a.removeAttribute('aria-controls');a.removeAttribute('aria-expanded');return a}
 let drawer=document.createElement('div');drawer.className='drawer'
 const logo3=$('header .brand').cloneNode(true);logo3.querySelectorAll('img+img').forEach(x=>x.remove())
 if(kind===1)logo3.firstElementChild.src='medya/incharge/logo.png'
 if(kind===2)logo3.firstElementChild.src='medya/next/logo-next.png'
 if(kind===5)logo3.firstElementChild.src='medya/klintek/KLINTEK_Logo_4_Beyaz.svg'
 drawer.append(logo3)
 const groups=document.createElement('div');groups.className='drawlinks'
 all('header nav .navitem').forEach(el=>{
  const root=clean($('a',el)),links=all('.drop a:not(.navpromo)',el).map(clean)
  if(!links.length||kind===5){groups.append(root);return}
  const section=document.createElement('details'),title=document.createElement('summary')
  title.textContent=root.textContent;section.append(title);links.forEach(a=>section.append(a))
  if(kind===2){section.open=true;title.onclick=e=>{e.preventDefault();root.click()}}
  else section.addEventListener('toggle',()=>{if(section.open)all('details',groups).forEach(t=>{if(t!==section)t.open=false})})
  groups.append(section)
 })
 const secondary=document.createElement('div');secondary.className='drawsub'
 all('header .sub a').forEach(x=>secondary.append(clean(x)))
 drawer.append(groups,secondary)
 if(kind===4)drawer.insertBefore(secondary,groups)
 if(kind===5){
 const bot=document.createElement('div');bot.className='drawlegal';bot.innerHTML='<a href="politikalar.html">Politikalar</a><a href="https://bosforaholding.com/kvkk.html">Gizlilik</a><a href="https://bosforaholding.com/cerez-politikasi.html">Çerezler</a><a href="https://bosforaholding.com/index.html">Bosfora Holding</a><span>© Klintek 2026</span>';drawer.append(bot)
 }
 const lookup=document.createElement('button');lookup.textContent='Site içinde ara　↗';lookup.className='opensearch';drawer.append(lookup)
 d.append(drawer)
 function findPage(){d.classList.remove('drawmode');$('.close',d).textContent='×';q.value='';q.oninput();if(!d.open)d.showModal();q.focus()}
 lookup.onclick=findPage
 all('.find').forEach(t=>t.onclick=findPage)
 all('.burger').forEach(t=>t.onclick=()=>{d.classList.add('drawmode');$('.close',d).textContent=kind===5?'×　Kapat':'×';d.showModal();d.scrollTop=0})
 d.addEventListener('close',()=>{d.classList.remove('drawmode');$('.close',d).textContent='×'})
}
if($('.policylist input'))$('.policylist input').oninput=e=>{let n=0;all('.policylist a').forEach(a=>{a.hidden=!norm(a.textContent).includes(norm(e.target.value.trim()));if(!a.hidden)n++});$('.policylist output').textContent=n?'':'Sonuç bulunamadı.'}
if(['bosfora/kariyer','incharge/isletmeler','next/teknoloji','mavera/isletme','madra/isletme','klintek/fizibilite'].some(x=>location.pathname.endsWith('/'+x+'.html'))&&new URLSearchParams(location.search).get('gorsel')==='yeni'){
 const ix=Number(document.body.className[1]),files=['bosfora','incharge','next','mavera','madra','klintek'],target=$('main img'),orig=target.getAttribute('src'),src='../secenekler/'+files[ix]+'.png'
 const dock=document.createElement('aside');dock.className='photodock';dock.innerHTML='<a href="../gorseller.html">← Seçki</a><strong>Temsili görsel</strong><button>Mevcut görseli göster</button>'
 document.body.append(dock)
 let choice=false
 const change=()=>{choice=!choice;target.src=choice?src:orig;target.style.objectPosition=choice&&ix===4?'center top':'';$('strong',dock).textContent=choice?'Temsili görsel':'Mevcut görsel';$('button',dock).textContent=choice?'Mevcut görseli göster':'Yeni görseli göster'}
 $('button',dock).onclick=change;change()
 if(ix===1)setTimeout(()=>target.scrollIntoView({block:'center',behavior:'instant'}),150)
}



;(()=>{
 const media=matchMedia('(max-width:900px)')
 const cols=all('.bf-col>button')
 function layer(btn,shown){
  btn.setAttribute('aria-expanded',String(shown))
  btn.nextElementSibling.inert=!shown
 }
 function reset(){cols.forEach(btn=>{layer(btn,!media.matches);btn.tabIndex=media.matches?0:-1})}
 reset(); media.addEventListener('change',reset)
 cols.forEach(btn=>btn.onclick=()=>{
  if(!media.matches)return
  const next=btn.getAttribute('aria-expanded')!=='true'
  cols.forEach(b=>layer(b,next&&b===btn))
 })
 $('.to-start')?.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'instant':'smooth'}))
 const team=all('.team-switch button')
 team.forEach((btn,j)=>btn.onclick=()=>{
   team.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   all('.peopleall>div').forEach((p,k)=>{p.hidden=j===0?p.dataset.group!=='board':j===1?p.dataset.group==='board':false})
 })
 team[0]?.click()
 const years=all('[data-year]')
 all('.timeline-controls button').forEach((b,j)=>b.onclick=()=>years[(years.findIndex(v=>v.classList.contains('current'))+(j?1:-1)+years.length)%years.length].click())
 all('.ticker').forEach(t=>{
   const items=all('a',t);if(!items.length)return
   let n=0
   function display(q){n=(q+items.length)%items.length;items.forEach((e,i)=>e.classList.toggle('live',i===n))}
   display(0)
   all('button',t).forEach((b,i)=>b.onclick=()=>display(n+(i?1:-1)))
   if(items.length>1&&!reduced)setInterval(()=>{if(!document.hidden&&!t.matches(':focus-within,:hover'))display(n+1)},6000)
 })
 const gallery=all('[data-view]')
 if(gallery.length){
  const viewer=document.createElement('dialog')
  viewer.className='view5'
  viewer.innerHTML='<img alt=""><button type="button" aria-label="Kapat">×</button>'
  document.body.append(viewer)
  let index
  const view=i=>{index=(i+gallery.length)%gallery.length;const pic=gallery[index];$('img',viewer).src=pic.currentSrc||pic.src;$('img',viewer).alt=pic.alt}
  gallery.forEach((e,i)=>{e.onclick=()=>{view(i);viewer.showModal()};e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();e.click()}}})
  viewer.onclick=()=>viewer.close()
  viewer.onkeydown=e=>{if(e.key==='ArrowRight')view(index+1);if(e.key==='ArrowLeft')view(index-1)}
 }
 if(!reduced){
  const observe=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return
    const node=entry.target;observe.unobserve(node)
    if(node.matches('.ic-bolt')){node.classList.add('lit');return}
    const k=node.matches('.kl-index a')?all('.kl-index a').indexOf(node):0
    node.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(0,0,.4,1)',delay:60*k,fill:'backwards'})
  }),{rootMargin:'0px 0px -6%'})
  all('.ic-bolt,.context-five article,.ic-split5,.kl-index a,.invest-cards,.newslead5,.app-walk').forEach(e=>observe.observe(e))
 }
})()
/* Kariyer hedefi */
if(location.hash==='#kariyer'&&document.getElementById('kariyer')?.matches('form')){
 const select=document.querySelector('#kariyer select[name=konu]');
 if(select)select.value='Kariyer';
}

if(location.hash==='#tumu')document.querySelector('.team-switch button:last-child')?.click();
if(document.body.classList.contains('p-istasyonlar')&&location.hash==='#corlu'){
 const district=document.querySelector('.filters select');
 if(district){district.value='Çorlu';district.dispatchEvent(new Event('change'))}
}
