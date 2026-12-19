// قائمة الموقع — مشتركة بين كل الصفحات
(()=>{
const btn=document.querySelector('.menu');if(!btn)return;
const L=[['/','الرئيسية'],['/remote.html','نظام الرقابة'],['/pricing.html','الشفافية المالية'],['/gallery.html','معرض التصاميم'],['/calculator.html','حاسبة الميزانية'],['/team.html','فريق طراز'],['/blog.html','المدوّنة'],['/contact.html','تواصل معنا']];
const st=document.createElement('style');
st.textContent=`
.nv{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;border:0;padding:clamp(80px,12svh,120px) clamp(22px,8vw,130px) 34px;background:rgba(8,7,6,.97);color:var(--tx);overflow:auto}
.nv[open]{display:grid;grid-template-rows:1fr auto;gap:24px;animation:nvIn .4s var(--ease)}
.nv::backdrop{background:none}
@keyframes nvIn{from{opacity:0}}
.nv-x{position:absolute;top:14px;inset-inline-end:var(--pad);width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:none;cursor:pointer;font-size:17px;color:var(--tx)}
.nv nav{display:grid;align-content:center;justify-items:start}
.nv nav a{font:700 clamp(25px,min(4vw,6.4svh),52px)/1.2 var(--kufi);padding:clamp(5px,1svh,10px) 0;color:#8f877b;transition:color .3s,transform .4s var(--ease)}
.nv nav a:hover,.nv nav a:focus-visible{color:var(--gold-hi);transform:translateX(-12px)}
.nv nav a[aria-current]{color:var(--tx)}
.nv-f{display:flex;flex-wrap:wrap;gap:8px 30px;font-size:14px;color:var(--mut)}
.menu:focus-visible,.nv-x:focus-visible{outline:2px solid var(--gold-hi);outline-offset:2px}
@media(prefers-reduced-motion:reduce){.nv[open]{animation:none}}`;
document.head.append(st);
const d=document.createElement('dialog');d.className='nv';d.setAttribute('aria-label','قائمة الموقع');
const here=location.pathname.replace(/(index)?(\.html)?$/,'').replace(/^\/blog\/.*/,'/blog');
d.innerHTML='<button class="nv-x" aria-label="إغلاق">✕</button><nav>'+L.map(([h,t])=>'<a href="'+h+'"'+(h.replace('.html','')===here?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav><div class="nv-f"><a href="https://wa.me/201214503036">واتساب <bdi dir="ltr">+20 121 450 3036</bdi></a><a href="mailto:info@tiraz.pro">info@tiraz.pro</a></div>';
document.body.append(d);
const close=()=>d.close();
btn.addEventListener('click',()=>{d.showModal();document.documentElement.style.overflow='hidden'});
d.querySelector('.nv-x').addEventListener('click',close);
d.addEventListener('close',()=>{document.documentElement.style.overflow=''});
})();
