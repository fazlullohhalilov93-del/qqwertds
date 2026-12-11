/* =====================================================
   NEXUS — main.js
   Логика: лоадер, тема, навигация, продукты, формы
   ===================================================== */

document.body.classList.add('loading');

/* ---------- LOADER ---------- */
(function initLoader(){
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  let p = 0;
  const timer = setInterval(()=>{
    p += Math.random() * 18 + 6;
    if (p >= 100) {
      p = 100;
      progress.style.width = '100%';
      clearInterval(timer);
      setTimeout(()=>{
        loader.classList.add('done');
        document.body.classList.remove('loading');
        window.dispatchEvent(new Event('loaderDone'));
      }, 400);
    } else {
      progress.style.width = p + '%';
    }
  }, 120);
})();

/* ---------- THEME ---------- */
(function initTheme(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('nexus-theme');
  if (saved) root.classList.toggle('light', saved === 'light');

  toggle.addEventListener('click', ()=>{
    root.classList.toggle('light');
    localStorage.setItem('nexus-theme', root.classList.contains('light') ? 'light' : 'dark');
  });
})();

/* ---------- CUSTOM CURSOR ---------- */
(function initCursor(){
  if (window.matchMedia('(hover:none)').matches) return;
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let mx = 0, my = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', e=>{
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });

  (function loop(){
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a,button,.tech-card,.product-card').forEach(el=>{
    el.addEventListener('mouseenter', ()=> cursor.style.cssText += 'width:56px;height:56px;background:rgba(0,229,255,.12)');
    el.addEventListener('mouseleave', ()=> cursor.style.cssText = '');
  });
})();

/* ---------- NAV ---------- */
(function initNav(){
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');

  window.addEventListener('scroll', ()=>{
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  burger.addEventListener('click', ()=>{
    burger.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{
      burger.classList.remove('active');
      links.classList.remove('open');
    });
  });
})();

/* ---------- PRODUCTS ---------- */
const PRODUCTS = [
  { id:1, name:'Neural Link Pro', cat:'neuro', tag:'Neuro', desc:'Имплант мозг-компьютер с 256 каналами и откликом 8 мс.', price:'$4 900' },
  { id:2, name:'Neural Band Lite', cat:'neuro', tag:'Neuro', desc:'Носимый нейроинтерфейс для сна и концентрации.', price:'$890' },
  { id:3, name:'Q-Core 1024', cat:'quantum', tag:'Quantum', desc:'Квантовый сопроцессор на 1024 кубита для оптимизации.', price:'$129 000' },
  { id:4, name:'Q-Key Crypto', cat:'quantum', tag:'Quantum', desc:'Квантовый генератор ключей для защищённых каналов.', price:'$2 400' },
  { id:5, name:'Synapse Engine', cat:'ai', tag:'AI', desc:'Мультимодальная AI-модель на 1.8 трлн параметров.', price:'$6 200' },
  { id:6, name:'Synapse Edge', cat:'ai', tag:'AI', desc:'On-device AI-модуль для автономных устройств.', price:'$1 100' },
  { id:7, name:'Holo Deck 360', cat:'display', tag:'Display', desc:'Объёмная проекция 360° с тактильной обратной связью.', price:'$8 700' },
  { id:8, name:'Holo Lens Mini', cat:'display', tag:'Display', desc:'Портативный голографический дисплей 4K.', price:'$2 300' },
  { id:9, name:'Bio Sensor X', cat:'sensor', tag:'Sensors', desc:'Биосенсор нового поколения с точностью 99%.', price:'$540' },
  { id:10, name:'Edge Compute Node', cat:'sensor', tag:'Sensors', desc:'Автономный вычислительный узел для IoT-сетей.', price:'$1 800' },
  { id:11, name:'Neural Vision', cat:'neuro', tag:'Neuro', desc:'Зрительный нейроимплант с разрешением 8K.', price:'$12 000' },
  { id:12, name:'Quantum Cloud', cat:'quantum', tag:'Quantum', desc:'Облачный доступ к квантовому кластеру NEXUS.', price:'$990/мес' },
];

const productGrid = document.getElementById('productGrid');
const emptyMsg = document.getElementById('emptyMsg');
const searchInput = document.getElementById('productSearch');
let currentFilter = 'all';

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p=>{
    const matchCat = currentFilter === 'all' || p.cat === currentFilter;
    const matchQuery = !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  productGrid.innerHTML = '';
  emptyMsg.hidden = filtered.length > 0;

  filtered.forEach((p, i)=>{
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <span class="product-tag">${p.tag}</span>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="product-foot">
        <span class="product-price">${p.price}</span>
        <button class="add-btn" data-id="${p.id}">В конфигуратор</button>
      </div>`;
    productGrid.appendChild(card);
    setTimeout(()=> card.classList.add('show'), 40 * i);
  });

  productGrid.querySelectorAll('.add-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.dataset.id);
      const list = JSON.parse(localStorage.getItem('nexus-config') || '[]');
      if (!list.includes(id)) {
        list.push(id);
        localStorage.setItem('nexus-config', JSON.stringify(list));
      }
      btn.textContent = 'Добавлено ✓';
      btn.classList.add('added');
      setTimeout(()=>{ btn.textContent = 'В конфигуратор'; btn.classList.remove('added'); }, 1600);
    });
  });
}

document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener('input', renderProducts);
renderProducts();

/* ---------- CONTACT FORM ---------- */
(function initForm(){
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem('nexus-contact', JSON.stringify(data));
    msg.hidden = false;
    msg.textContent = `Спасибо, ${data.name}! Заявка сохранена. Мы свяжемся с вами.`;
    form.reset();
    setTimeout(()=> msg.hidden = true, 5000);
  });
})();

/* ---------- CARD GLOW FOLLOW ---------- */
document.querySelectorAll('.tech-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

/* ---------- COUNTERS ---------- */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    if (el.dataset.done) return;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let val = 0;
    const step = target / 60;
    const tick = setInterval(()=>{
      val += step;
      if (val >= target) { val = target; clearInterval(tick); }
      el.textContent = Math.floor(val) + suffix;
    }, 18);
    el.dataset.done = '1';
  });
}

/* ---------- SWIPER ---------- */
(function initSwiper(){
  if (typeof Swiper === 'undefined') return;
  new Swiper('.showcaseSwiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    grabCursor: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    }
  });
})();

/* ---------- EXPORT ---------- */
window.NEXUS = { animateCounters };