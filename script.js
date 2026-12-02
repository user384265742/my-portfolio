const d=document,r=d.documentElement;
r.classList.add('js');
try{r.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}

d.addEventListener('DOMContentLoaded',()=>{
  // Мобильді мәзір
  const m=d.getElementById('menu'),b=d.getElementById('burger');
  const close=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰'};
  b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));

  // Ашық / қараңғы режим
  d.getElementById('theme').addEventListener('click',()=>{
    const t=r.dataset.theme==='dark'?'light':'dark';
    r.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  });

  // Scroll анимациясы
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}
  }),{threshold:.12});
  d.querySelectorAll('.rv').forEach(x=>io.observe(x));

  // Байланыс формасын тексеру
  const f=d.getElementById('form');
  if(!f)return;
  const rules={
    n:v=>!v.trim()?'Аты-жөні өрісі бос болмауы керек.':v.trim().length<2?'Аты-жөніңіз кемінде 2 әріптен тұруы керек.':'',
    e:v=>!v.trim()?'Email өрісі бос болмауы керек.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'Email форматы дұрыс емес. Мысалы: name@mail.kz':'',
    m:v=>!v.trim()?'Хабарлама өрісі бос болмауы керек.':v.trim().length<10?'Хабарлама кемінде 10 таңбадан тұруы керек.':''
  };
  const show=(el,msg)=>{el.parentNode.querySelector('.err').textContent=msg;el.classList.toggle('bad',!!msg);return !msg};
  const ok=d.getElementById('ok');
  Object.keys(rules).forEach(k=>f.elements[k].addEventListener('input',e=>show(e.target,rules[k](e.target.value))));
  f.addEventListener('submit',ev=>{
    ev.preventDefault();
    let valid=true;
    Object.keys(rules).forEach(k=>{if(!show(f.elements[k],rules[k](f.elements[k].value)))valid=false});
    if(valid){
      ok.hidden=false;f.reset();
      setTimeout(()=>{ok.hidden=true},7000);
    }else ok.hidden=true;
  });
});
