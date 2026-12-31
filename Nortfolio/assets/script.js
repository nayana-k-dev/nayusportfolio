const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.textContent=open?'×':'☰';menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.textContent='☰';menu.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();

document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const track=gallery.querySelector('.gallery-track');
  const slides=[...gallery.querySelectorAll('.gallery-slide')];
  const count=gallery.querySelector('[data-count]');
  const prev=gallery.querySelector('[data-prev]');
  const next=gallery.querySelector('[data-next]');
  let active=0;
  const update=()=>{
    track.style.transform=`translateX(-${active*100}%)`;
    count.textContent=`${String(active+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    prev.disabled=active===0;
    next.disabled=active===slides.length-1;
    prev.style.opacity=prev.disabled?'.4':'1';
    next.style.opacity=next.disabled?'.4':'1';
  };
  prev.addEventListener('click',()=>{if(active>0){active--;update();}});
  next.addEventListener('click',()=>{if(active<slides.length-1){active++;update();}});
  update();
});

document.getElementById('copy').addEventListener('click',async()=>{
  const status=document.getElementById('copyStatus');
  try{await navigator.clipboard.writeText('nayanak0107@gmail.com');status.textContent='Copied';}
  catch{status.textContent='nayanak0107@gmail.com';}
  setTimeout(()=>status.textContent='',2200);
});
