/* مدونة طراز — مشغّل الفيديو، البحث، المراحل، المقالة */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const onScroll=f=>{let t;const r=()=>{t=0;f()};const q=()=>{t=t||requestAnimationFrame(r)};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()};

/* ═══ مشغّل الفيديو: ما بيحمّلش حاجة من يوتيوب/انستجرام/فيسبوك إلا بعد الضغط ═══ */
const vids=$$('[data-v]');
if(vids.length){
  const NET={yt:'يوتيوب',ig:'انستجرام',fb:'فيسبوك'};let cur=0;
  const d=document.createElement('dialog');d.className='vd';d.setAttribute('aria-label','مشغّل الفيديو');
  d.innerHTML='<button class="vd-x" aria-label="إغلاق">✕</button><div class="vd-f"></div><div class="vd-i"><h3 aria-live="polite"></h3><p></p><div class="vd-l"></div><div class="vd-n"><button data-s="-1">السابق</button><button data-s="1">التالي</button></div></div>';
  document.body.append(d);
  const show=i=>{
    cur=(i+vids.length)%vids.length;const a=vids[cur],n=a.dataset.n,f=$('.vd-f',d);
    f.className='vd-f '+n;
    const fr=document.createElement('iframe');fr.src=a.dataset.v;fr.title=a.dataset.t;fr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';fr.allowFullscreen=true;fr.referrerPolicy='strict-origin-when-cross-origin';
    f.replaceChildren(fr);
    $('h3',d).textContent=a.dataset.t;$('p',d).textContent=a.dataset.d;
    $('.vd-l',d).innerHTML=(a.dataset.a&&!location.pathname.endsWith(a.dataset.a)?`<a class="lk" href="${esc(a.dataset.a)}">اقرا المقالة بالتفصيل</a>`:'')+`<a class="lk" href="${esc(a.href)}" target="_blank" rel="noopener">افتحه على ${NET[n]}</a>`;
    $('.vd-n',d).hidden=vids.length<2;$('.vd-n',d).style.display=vids.length<2?'none':'';
  };
  vids.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);d.showModal();document.documentElement.style.overflow='hidden'}));
  d.addEventListener('click',e=>{const s=e.target.closest('[data-s]');if(s)show(cur+ +s.dataset.s);else if(e.target===d||e.target.closest('.vd-x'))d.close()});
  d.addEventListener('close',()=>{$('.vd-f',d).replaceChildren();document.documentElement.style.overflow='';vids[cur].focus({preventScroll:true})});
}
/* أسهم شريط الفيديو */
const rail=$('.bv .bv-r'),arr=$$('.bv-a button');
if(rail&&arr.length){
  const st=()=>{const m=rail.scrollWidth-rail.clientWidth,x=Math.abs(rail.scrollLeft);$('.bv-a').hidden=m<8;arr[0].disabled=x<4;arr[1].disabled=x>m-4};
  arr.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?-1:1)*rail.clientWidth*.7,behavior:calm?'auto':'smooth'}));
  rail.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
}

/* ═══ الدخول ═══ */
const bh=$('.bh');
if(bh&&!calm)onScroll(()=>bh.style.setProperty('--p',Math.min(1,scrollY/innerHeight).toFixed(3)));

/* ═══ إنت فين دلوقتي: كل مرحلة بتقرّب من باب الشقة ═══ */
const bs=$('.bs');
if(bs){
  const L=$$('.bs-l ol'),B=$$('.bs-n button'),N=L.length,span=()=>bs.offsetHeight-innerHeight;let last=-1;
  onScroll(()=>{
    const p=Math.min(1,Math.max(0,-bs.getBoundingClientRect().top/span()));
    bs.style.setProperty('--p',p.toFixed(3));
    const k=Math.min(N-1,Math.floor(p*N));
    if(k!==last){last=k;[L,B].forEach(x=>x.forEach((e,i)=>e.classList.toggle('on',i===k)));B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}
  });
  B.forEach((b,i)=>b.onclick=()=>scrollTo({top:bs.getBoundingClientRect().top+scrollY+span()*(i+.5)/N,behavior:calm?'auto':'smooth'}));
}

/* ═══ الأقسام: الصورة بتتغير مع القسم ═══ */
const bl=$('.bl');
if(bl){
  const im=$$('.bl-i img'),set=id=>im.forEach(x=>{const on=x.dataset.c===id;if(on&&x.dataset.src){x.src=x.dataset.src;x.removeAttribute('data-src')}x.classList.toggle('on',on)});
  $$('details',bl).forEach(d=>{const s=$('summary',d);d.addEventListener('toggle',()=>d.open&&set(d.dataset.c));s.addEventListener('pointerenter',()=>set(d.dataset.c));s.addEventListener('focus',()=>set(d.dataset.c))});
}

/* ═══ كلمة من القاموس ═══ */
const bg=$('.bg');
if(bg){
  const T=JSON.parse($('#terms').textContent);let i=0;
  $('[data-next]',bg).onclick=()=>{i=(i+1)%T.length;$('h2',bg).textContent=T[i][0];$('p',bg).textContent=T[i][1]};
}

/* ═══ البحث ═══ */
const q=$('#q'),res=$('#res');
if(q){
  let data,wait;
  const norm=s=>(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const load=()=>wait=wait||fetch('/blog/search-index.json').then(r=>r.json()).then(j=>{data=j.map(a=>({...a,nt:norm(a.t),nh:norm(a.t+' '+a.e+' '+a.g.join(' ')+' '+a.k.join(' '))}));run()}).catch(()=>{wait=null});
  const run=()=>{
    const w=norm(q.value).trim().split(/\s+/).filter(Boolean);
    if(!data||w.join('').length<2){res.hidden=true;return}
    const hit=data.filter(a=>w.every(x=>a.nh.includes(x))).map(a=>[w.reduce((s,x)=>s+(a.nt.includes(x)?3:1),0),a]).sort((a,b)=>b[0]-a[0]).slice(0,12);
    res.innerHTML=hit.length?hit.map(([,a])=>`<a href="${esc(a.u)}"><small>${esc(a.c)}</small>${esc(a.t)}</a>`).join(''):'<p>مفيش نتيجة. جرّب كلمة أبسط، زي: عزل.</p>';
    res.hidden=false;res.scrollTop=0;
  };
  q.addEventListener('focus',()=>{load();run()});q.addEventListener('input',()=>{load();run()});
  $$('[data-q]').forEach(b=>b.onclick=()=>{q.value=b.dataset.q;q.focus({preventScroll:true});load();run()});
  const box=q.closest('.bh-s');
  box.addEventListener('keydown',e=>{
    if(e.key==='Escape'){res.hidden=true;q.focus()}
    const a=$$('a',res);if(res.hidden||!a.length)return;
    const i=a.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();a[Math.min(a.length-1,i+1)].focus()}
    if(e.key==='ArrowUp'){e.preventDefault();i<1?q.focus():a[i-1].focus()}
    if(e.key==='Enter'&&document.activeElement===q){e.preventDefault();location.href=a[0].href}
  });
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.bh-s,.bh-q'))res.hidden=true});
}

/* ═══ المقالة ═══ */
const ac=$('.ac');
if(ac){
  const bar=$('.pb i'),H=$$('h2[id],.fq',ac),T=$$('.toc a'),toc=$('.toc');
  if(toc)toc.open=innerWidth>1100;
  onScroll(()=>{
    const r=ac.getBoundingClientRect();bar.style.transform=`scaleX(${Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height))})`;
    let id='';H.forEach(h=>{if(h.getBoundingClientRect().top<innerHeight*.35)id=h.id});
    T.forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
  });
  $$('.checklist').forEach(c=>{const b=$$('input',c);c.addEventListener('change',()=>$('.chprog',c).textContent=b.filter(x=>x.checked).length+' / '+b.length)});
  const wa=$('[data-wa]'),cp=$('[data-cp]');
  wa.href='https://wa.me/?text='+encodeURIComponent(document.title+'\n'+location.href);
  cp.onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>{cp.textContent='اتنسخ ✓';setTimeout(()=>cp.textContent='انسخ الرابط',1900)},()=>{});
}
})();
