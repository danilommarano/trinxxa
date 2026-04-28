/* ============ DATA ============ */
const HERO_SLIDES = [
  {
    eyebrow: 'Drop 03 / Abril 26',
    title: 'Ritual<br/>Vol.III',
    sub: 'Doze peças. Tinta sobre algodão. Caligrafia que sangra. A nova coleção da Trinxa chegou.',
    cta: 'Comprar agora',
    bg: '/assets/product-fck-music.png',
    tone: 'dark'
  },
  {
    eyebrow: 'Edição limitada',
    title: 'Sangue<br/>&amp; Tinta',
    sub: 'Tracksuit em sarja vinho com bordados em creme. 80 unidades numeradas à mão.',
    cta: 'Ver tracksuit',
    bg: '/assets/product-tracksuit.png',
    tone: 'vinho'
  },
  {
    eyebrow: 'Capsule 02',
    title: 'Fuck<br/>Music',
    sub: 'Música que machuca, roupa que protege. Cápsula desenvolvida em parceria com o Estúdio Trinxa.',
    cta: 'Explorar',
    bg: '/assets/product-pink-script.png',
    tone: 'pink'
  },
  {
    eyebrow: 'Archive · 2024',
    title: 'Demônios<br/>Mansos',
    sub: 'Últimas peças do drop original que iniciou tudo. Quando acabou, acabou.',
    cta: 'Garimpar',
    bg: '/assets/product-fck-music.png',
    tone: 'dark'
  },
];

const PRODUCTS = [
  { id: 'mol-001', name: 'Moletom Fuck Music', cat: 'moletom', price: 489, img: '/assets/product-fck-music.png', tag: 'NOVO', sizes: ['P','M','G','GG'], featured: true },
  { id: 'cam-001', name: 'Camiseta Pink Script', cat: 'camiseta', price: 189, img: '/assets/product-pink-script.png', tag: 'NOVO', sizes: ['P','M','G','GG'] },
  { id: 'jaq-001', name: 'Tracksuit Vinho — Top', cat: 'jaqueta', price: 549, img: '/assets/product-tracksuit.png', tag: 'LTD', sizes: ['M','G','GG'] },
  { id: 'cal-001', name: 'Tracksuit Vinho — Calça', cat: 'calca', price: 449, img: '/assets/product-tracksuit.png', tag: 'LTD', sizes: ['M','G','GG'] },
  { id: 'bon-001', name: 'Boné Trinxa Black', cat: 'bone', price: 159, img: null, tag: 'NOVO', sizes: ['ÚNICO'] },
  { id: 'mol-002', name: 'Hoodie Ritual Vinho', cat: 'moletom', price: 519, img: null, tag: null, sizes: ['P','M','G','GG'] },
  { id: 'cam-002', name: 'Camiseta Caligrafia', cat: 'camiseta', price: 199, img: null, tag: null, sizes: ['P','M','G','GG'] },
  { id: 'jaq-002', name: 'Bomber Sangue', cat: 'jaqueta', price: 689, img: null, tag: 'LTD', sizes: ['M','G','GG'] },
  { id: 'cal-002', name: 'Cargo Pesada Black', cat: 'calca', price: 419, img: null, tag: null, sizes: ['P','M','G','GG'] },
  { id: 'cam-003', name: 'Camiseta Demônios', cat: 'camiseta', price: 179, img: null, tag: 'ESGOTANDO', sizes: ['P','M','G'] },
  { id: 'aces-001', name: 'Corrente Trinxa Prata', cat: 'acessorio', price: 289, img: null, tag: null, sizes: ['ÚNICO'] },
  { id: 'aces-002', name: 'Bandana Caligrafia', cat: 'acessorio', price: 89, img: null, tag: null, sizes: ['ÚNICO'] },
  { id: 'mol-003', name: 'Cropped Manso Black', cat: 'moletom', price: 389, img: null, tag: null, sizes: ['P','M','G'] },
];

/* ============ HERO CAROUSEL ============ */
const heroTrack = document.getElementById('heroTrack');
const heroDots = document.getElementById('heroDots');
const heroMeta = document.getElementById('heroMeta');
let heroIdx = 0;
let heroTimer;

HERO_SLIDES.forEach((s, i) => {
  const slide = document.createElement('div');
  slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
  slide.innerHTML = `
    <div class="hero-bg" style="background-image: url('${s.bg}')"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-eyebrow">${s.eyebrow}</div>
      <h1 class="hero-title">${s.title}</h1>
      <p class="hero-sub">${s.sub}</p>
      <a href="#" class="hero-cta"><span>${s.cta}</span><span class="arrow">→</span></a>
    </div>
  `;
  heroTrack.appendChild(slide);

  const dot = document.createElement('button');
  dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
  dot.onclick = () => goHero(i);
  heroDots.appendChild(dot);
});

function goHero(i) {
  heroIdx = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
  heroTrack.style.transform = `translateX(-${heroIdx * 100}%)`;
  document.querySelectorAll('.hero-slide').forEach((el, idx) => el.classList.toggle('active', idx === heroIdx));
  document.querySelectorAll('.hero-dot').forEach((el, idx) => el.classList.toggle('active', idx === heroIdx));
  heroMeta.textContent = String(heroIdx + 1).padStart(2, '0') + ' / ' + String(HERO_SLIDES.length).padStart(2, '0');
  resetHeroTimer();
}

function resetHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => goHero(heroIdx + 1), 7000);
}

document.getElementById('heroPrev').onclick = () => goHero(heroIdx - 1);
document.getElementById('heroNext').onclick = () => goHero(heroIdx + 1);
resetHeroTimer();

/* ============ PRODUCT CAROUSEL ============ */
const prodTrack = document.getElementById('prodTrack');
const prodProgress = document.getElementById('prodProgress');
let activeCat = 'all';

function renderProducts() {
  const filtered = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  prodTrack.innerHTML = filtered.map(p => productCard(p)).join('');
  prodTrack.scrollTo({ left: 0, behavior: 'smooth' });
  updateProgress();
}

function productCard(p) {
  const imgStyle = p.img ? `background-image: url('${p.img}'); background-size: cover; background-position: center;` : '';
  const placeholder = !p.img ? placeholderFor(p) : '';
  const tag = p.tag ? `<div class="prod-tag${p.tag === 'ESGOTANDO' ? ' sold' : ''}">${p.tag}</div>` : '';
  return `
    <div class="prod" onclick="addToCart('${p.id}')">
      <div class="prod-img">
        <div class="prod-img-inner" style="${imgStyle}">${placeholder}</div>
        ${tag}
        <div class="prod-quick">+ Adicionar</div>
      </div>
      <h4 class="prod-name">${p.name}</h4>
      <div class="prod-meta">
        <div class="prod-price">R$ ${p.price.toFixed(0)}</div>
        <div class="prod-sizes">${p.sizes.join(' · ')}</div>
      </div>
    </div>
  `;
}

function placeholderFor(p) {
  const map = {
    'bon-001': { tone: 'dark', glyph: 'T' },
    'mol-002': { tone: 'vinho', glyph: 'R' },
    'cam-002': { tone: 'cream', glyph: 'CA' },
    'jaq-002': { tone: 'vinho', glyph: 'B' },
    'cal-002': { tone: 'dark', glyph: 'C' },
    'cam-003': { tone: 'bone', glyph: 'D' },
    'aces-001': { tone: 'dark', glyph: '✚' },
    'aces-002': { tone: 'vinho', glyph: '∞' },
    'mol-003': { tone: 'dark', glyph: 'M' },
  };
  const cfg = map[p.id] || { tone: 'dark', glyph: 'T' };
  return `<div class="ph-base ${cfg.tone}">
    <div class="ph-glyph ${cfg.glyph.length > 1 ? 'sm' : ''}">${cfg.glyph}</div>
    <div class="ph-tag">${p.cat} · ${p.id}</div>
  </div>`;
}

document.querySelectorAll('.chip').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    activeCat = c.dataset.cat;
    renderProducts();
  });
});

document.getElementById('prodPrev').onclick = () => prodTrack.scrollBy({ left: -prodTrack.clientWidth * 0.7, behavior: 'smooth' });
document.getElementById('prodNext').onclick = () => prodTrack.scrollBy({ left: prodTrack.clientWidth * 0.7, behavior: 'smooth' });
prodTrack.addEventListener('scroll', updateProgress);

function updateProgress() {
  const max = prodTrack.scrollWidth - prodTrack.clientWidth;
  if (max <= 0) { prodProgress.style.width = '100%'; prodProgress.style.left = '0'; return; }
  const ratio = prodTrack.scrollLeft / max;
  const visible = prodTrack.clientWidth / prodTrack.scrollWidth;
  prodProgress.style.width = (visible * 100) + '%';
  prodProgress.style.left = (ratio * (100 - visible * 100)) + '%';
}

renderProducts();

/* ============ THEME TOGGLE ============ */
const themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  document.getElementById('iconMoon').innerHTML = next === 'dark'
    ? '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'
    : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>';
  localStorage.setItem('trinxa-theme', next);
};

const saved = localStorage.getItem('trinxa-theme');
if (saved) {
  document.documentElement.setAttribute('data-theme', saved);
  if (saved === 'light') {
    document.getElementById('iconMoon').innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>';
  }
}

/* ============ CART ============ */
const CART_KEY = 'trinxa-cart';
let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
if (!cart.length) {
  cart = [
    { id: 'mol-001', qty: 1, size: 'M' },
    { id: 'cam-001', qty: 1, size: 'G' }
  ];
}

function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function renderCart() {
  const body = document.getElementById('cartBody');
  if (!cart.length) {
    body.innerHTML = `<div style="padding:48px 0; text-align:center; color:var(--fg-muted); font-size:12px; letter-spacing:0.15em; text-transform:uppercase">Seu carrinho está vazio</div>`;
    document.getElementById('cartSubtotal').textContent = 'R$ 0';
    document.getElementById('cartTotal').textContent = 'R$ 0';
    document.getElementById('cartCount').textContent = '0';
    document.getElementById('cartCount').style.display = 'none';
    return;
  }
  body.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    const thumb = p.img ? `style="background-image: url('${p.img}')"` : '';
    return `
      <div class="cart-item">
        <div class="cart-thumb" ${thumb}>${!p.img ? placeholderFor(p) : ''}</div>
        <div class="cart-info">
          <h5>${p.name}</h5>
          <p>Tam ${item.size} · ${p.cat}</p>
          <div class="qty">
            <button onclick="changeQty('${p.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty('${p.id}', 1)">+</button>
          </div>
        </div>
        <div class="cart-price">R$ ${(p.price * item.qty).toFixed(0)}</div>
      </div>
    `;
  }).join('');
  const subtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  document.getElementById('cartSubtotal').textContent = 'R$ ' + subtotal.toFixed(0);
  document.getElementById('cartTotal').textContent = 'R$ ' + subtotal.toFixed(0);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cartCount').style.display = totalQty ? 'grid' : 'none';
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
  renderCart();
}

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1, size: p.sizes[Math.min(1, p.sizes.length - 1)] });
  saveCart();
  renderCart();
  openDrawer();
  toast(`✓ ${p.name} adicionado`);
}

renderCart();

/* ============ DRAWERS / OVERLAYS ============ */
const drawer = document.getElementById('drawer');
const veil = document.getElementById('drawerVeil');

function openDrawer() { drawer.classList.add('open'); veil.classList.add('open'); }
function closeDrawer() { drawer.classList.remove('open'); veil.classList.remove('open'); }

document.getElementById('cartBtn').onclick = openDrawer;
document.getElementById('drawerClose').onclick = closeDrawer;
veil.onclick = closeDrawer;

const searchOverlay = document.getElementById('searchOverlay');
document.getElementById('searchBtn').onclick = () => {
  searchOverlay.classList.add('open');
  setTimeout(() => document.getElementById('searchInput').focus(), 400);
};
document.getElementById('searchClose').onclick = () => searchOverlay.classList.remove('open');

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    searchOverlay.classList.remove('open');
    closeAuth();
  }
});

const authVeil = document.getElementById('authVeil');
document.getElementById('loginBtn').onclick = () => authVeil.classList.add('open');
authVeil.onclick = closeAuth;

function closeAuth() { authVeil.classList.remove('open'); }

document.querySelectorAll('.auth-tab').forEach(t => {
  t.onclick = () => {
    document.querySelectorAll('.auth-tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const isLogin = t.dataset.tab === 'login';
    document.getElementById('authBody').innerHTML = isLogin
      ? `<h3>Bem-vindo</h3>
         <p class="lead">Entre para acompanhar pedidos e acessar drops exclusivos.</p>
         <form onsubmit="event.preventDefault(); closeAuth(); toast('Login simulado ✓')">
           <div class="field"><label>E-mail</label><input type="email" required placeholder="voce@email.com" /></div>
           <div class="field"><label>Senha</label><input type="password" required placeholder="••••••••" /></div>
           <button type="submit" class="btn-primary">Entrar →</button>
         </form>
         <div class="auth-foot">Esqueceu a senha? <a href="#">Recuperar acesso</a></div>`
      : `<h3>Junte-se à seita</h3>
         <p class="lead">Crie sua conta e seja o primeiro a saber dos próximos drops.</p>
         <form onsubmit="event.preventDefault(); closeAuth(); toast('Conta criada ✓')">
           <div class="field"><label>Nome</label><input required placeholder="Seu nome" /></div>
           <div class="field"><label>E-mail</label><input type="email" required placeholder="voce@email.com" /></div>
           <div class="field"><label>Senha</label><input type="password" required placeholder="mínimo 8 caracteres" /></div>
           <button type="submit" class="btn-primary">Criar conta →</button>
         </form>
         <div class="auth-foot">Ao criar conta você aceita os <a href="#">termos</a>.</div>`;
  };
});

/* ============ UTIL ============ */
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function newsletter(e) {
  e.preventDefault();
  e.target.querySelector('input').value = '';
  toast('✓ Bem-vindo à seita');
}

function goCategory(c) { toast('Navegando para ' + c.toUpperCase()); }
