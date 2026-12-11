/**
 * Kedai Aleka — Interactive Menu Board & Mobile Navigation
 */

const MENU_CATEGORIES = [
  {
    id: 'kopi',
    label: 'Kopi',
    title: 'KOPI',
    note: '*Untuk beans Americano menyesuaikan request',
    items: [
      { name: 'Americano', price: 'Rp10.000', photo: './assets/menu/americano-ice.webp' },
      { name: 'Kopi Gula Aren', price: 'Rp12.000' },
      { name: 'Kopi Aleka', price: 'Rp15.000', badge: 'Andalan', photo: './assets/menu/kopsuren-busesalt.webp' },
      { name: 'Avocado Kopi', price: 'Rp20.000', photo: './assets/menu/varian-americano.webp' },
      { name: 'Kopi Susu Gula Aren', price: 'Rp15.000', badge: 'Favorit', photo: './assets/menu/kopi-susu-gula-aren.webp' },
      { name: 'Kopi Susu Pandan', price: 'Rp15.000' },
      { name: 'Butterscotch Latte', price: 'Rp15.000' },
      { name: 'Butterscotch Sea Salt', price: 'Rp20.000', badge: 'Andalan', photo: './assets/menu/butterscotch-sea-salt.webp' },
      { name: 'Orange Americano', price: 'Rp15.000', photo: './assets/menu/varian-americano.webp' },
      { name: 'Lemon Americano', price: 'Rp15.000', photo: './assets/menu/varian-americano.webp' },
    ],
  },
  {
    id: 'non-kopi',
    label: 'Non-Kopi',
    title: 'NON KOPI',
    items: [
      { name: 'Es Teh', price: 'Rp5.000' },
      { name: 'Lychee Tea', price: 'Rp8.000' },
      { name: 'Lemon Tea', price: 'Rp10.000' },
      { name: 'Es Jeruk', price: 'Rp10.000' },
      { name: 'Es Lemon', price: 'Rp10.000' },
      { name: 'Matcha', price: 'Rp20.000', photo: './assets/menu/matcha.webp' },
      { name: 'Matcha Sea Salt', price: 'Rp25.000' },
      { name: 'Milo Cream', price: 'Rp20.000' },
      { name: 'Chocolate', price: 'Rp25.000', photo: './assets/menu/chocomilk.webp' },
    ],
  },
  {
    id: 'milk-series',
    label: 'Milk Series',
    title: 'MILK SERIES',
    items: [
      { name: 'Red Velvet', price: 'Rp20.000', photo: './assets/menu/red-velvet.webp' },
      { name: 'Butterscotch Milk', price: 'Rp20.000' },
      { name: 'Orange Milk', price: 'Rp20.000' },
      { name: 'Lemon Milk', price: 'Rp20.000' },
      { name: 'Taro Milk', price: 'Rp20.000', badge: 'Favorit', photo: './assets/menu/taro-milk.webp' },
    ],
  },
  {
    id: 'makanan-ringan',
    label: 'Makanan Ringan',
    title: 'MAKANAN RINGAN',
    items: [
      { name: 'Martabak Mini (1 pcs)', price: 'Rp4.000', photo: './assets/menu/martabak-mini.webp' },
      { name: 'Martabak Mini (1 porsi isi 5)', price: 'Rp20.000', photo: './assets/menu/martabak-mini.webp' },
      { name: 'Roti Bakar', price: 'Rp15.000' },
      { name: 'Pisang Keju', price: 'Rp15.000', photo: './assets/menu/pisang-keju.webp' },
      { name: 'Tempe Mendoan', price: 'Rp15.000', photo: './assets/menu/tempe-mendoan-martabak-mini.webp' },
      { name: 'Kentang', price: 'Rp15.000' },
      { name: 'Nugget', price: 'Rp15.000' },
      { name: 'Sosis', price: 'Rp15.000' },
      { name: 'Otak Otak', price: 'Rp15.000', photo: './assets/menu/otak2-mie-goreng.webp' },
      { name: 'Mix Plater (kentang, nugget, sosis, otak-otak)', price: 'Rp30.000', badge: 'Andalan' },
    ],
  },
  {
    id: 'makanan-berat',
    label: 'Makanan Berat',
    title: 'MAKANAN BERAT',
    items: [
      { name: 'Ayam Geprek + Nasi', price: 'Rp15.000' },
      { name: 'Ayam Lalapan + Nasi', price: 'Rp20.000' },
      { name: 'Mie Goreng', price: 'Rp10.000', photo: './assets/menu/otak2-mie-goreng.webp' },
      { name: 'Mie Goreng + Telur', price: 'Rp15.000' },
    ],
  },
  {
    id: 'add-on',
    label: 'Add-On',
    title: 'ADD-ON',
    items: [
      { name: 'Espresso', price: 'Rp5.000', photo: './assets/menu/hot-americano.webp' },
      { name: 'Sugar', price: 'Rp5.000' },
      { name: 'Caramel syrup', price: 'Rp5.000' },
      { name: 'Crumble', price: 'Rp5.000' },
    ],
  },
];

const FILTER_TABS = [
  { id: 'semua', label: 'Semua' },
  ...MENU_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    count: category.items.length,
  })),
];

let activeCategoryId = 'semua';

function renderTabs() {
  const tabsContainer = document.getElementById('menu-tabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = '';

  FILTER_TABS.forEach((tab) => {
    const isActive = tab.id === activeCategoryId;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(isActive));
    button.dataset.category = tab.id;

    button.className = isActive
      ? 'inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-ivory transition-colors duration-150 ease-aleka focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
      : 'inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-navy/15 bg-paper px-4 py-2 text-sm font-medium text-navy-soft transition-colors duration-150 ease-aleka hover:border-caramel hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = tab.label;
    button.appendChild(labelSpan);

    if (typeof tab.count === 'number') {
      const countSpan = document.createElement('span');
      countSpan.textContent = String(tab.count);
      countSpan.className = isActive
        ? 'text-xs tabular-nums text-cream/75'
        : 'text-xs tabular-nums text-navy-muted';
      button.appendChild(countSpan);
    }

    button.addEventListener('click', () => {
      if (activeCategoryId === tab.id) return;
      activeCategoryId = tab.id;
      renderTabs();
      renderMenuBoard();
    });

    tabsContainer.appendChild(button);
  });
}

function openPhotoModal(item) {
  const modal = document.getElementById('photo-modal');
  const img = document.getElementById('photo-modal-img');
  const title = document.getElementById('photo-modal-title');
  const price = document.getElementById('photo-modal-price');
  if (!modal || !img || !title || !price || !item.photo) return;

  img.src = item.photo;
  img.alt = `Foto ${item.name} — Kedai Aleka`;
  title.textContent = item.name;
  price.textContent = item.price;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

function closePhotoModal() {
  const modal = document.getElementById('photo-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

function initPhotoModal() {
  const modal = document.getElementById('photo-modal');
  const closeBtn = document.getElementById('photo-modal-close');
  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', closePhotoModal);
  }
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closePhotoModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closePhotoModal();
    }
  });
}

function createMenuRow(item) {
  const li = document.createElement('li');
  li.className = 'flex items-center justify-between py-2.5 text-sm sm:text-[15px]';

  const leftWrap = document.createElement('div');
  leftWrap.className = 'flex min-w-0 items-center gap-3 pr-2';

  if (item.photo) {
    const thumbBtn = document.createElement('button');
    thumbBtn.type = 'button';
    thumbBtn.setAttribute('aria-label', `Lihat foto ${item.name}`);
    thumbBtn.className =
      'group relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-navy/15 bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-paper';

    const thumbImg = document.createElement('img');
    thumbImg.src = item.photo;
    thumbImg.alt = item.name;
    thumbImg.loading = 'lazy';
    thumbImg.className =
      'aspect-square h-full w-full object-cover transition-transform duration-150 ease-aleka group-hover:scale-105';

    thumbBtn.appendChild(thumbImg);
    thumbBtn.addEventListener('click', () => openPhotoModal(item));
    leftWrap.appendChild(thumbBtn);
  }

  const nameSpan = document.createElement('span');
  nameSpan.className = 'min-w-0 font-medium leading-snug text-navy';
  nameSpan.textContent = item.name;
  leftWrap.appendChild(nameSpan);

  const leader = document.createElement('span');
  leader.className = 'menu-leader';
  leader.setAttribute('aria-hidden', 'true');

  const priceSpan = document.createElement('span');
  priceSpan.className = 'shrink-0 font-semibold text-navy tabular-nums';
  priceSpan.textContent = item.price;

  li.appendChild(leftWrap);
  li.appendChild(leader);
  li.appendChild(priceSpan);

  return li;
}

function renderMenuBoard() {
  const board = document.getElementById('menu-board');
  if (!board) return;

  const isSingleView = activeCategoryId !== 'semua';
  const visibleCategories = isSingleView
    ? MENU_CATEGORIES.filter((cat) => cat.id === activeCategoryId)
    : MENU_CATEGORIES;

  board.className = isSingleView
    ? 'mt-8 grid grid-cols-1 max-w-3xl items-start gap-6'
    : 'mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2';

  board.innerHTML = '';

  visibleCategories.forEach((category) => {
    const card = document.createElement('section');
    card.className =
      'flex flex-col rounded-2xl border border-navy/12 bg-paper p-6 shadow-card sm:p-7';
    card.setAttribute('aria-label', `Kategori ${category.label}`);

    const header = document.createElement('div');
    header.className =
      'flex items-center justify-between border-b border-navy/15 pb-3';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'flex items-center gap-2.5';

    const dot = document.createElement('span');
    dot.className = 'h-2.5 w-2.5 rounded-full bg-caramel';
    dot.setAttribute('aria-hidden', 'true');

    const title = document.createElement('h3');
    title.className = 'font-display text-xl font-medium text-navy';
    title.textContent = category.label;

    titleWrap.appendChild(dot);
    titleWrap.appendChild(title);

    const count = document.createElement('span');
    count.className = 'text-xs font-medium text-navy-muted tabular-nums';
    count.textContent = `${category.items.length} menu`;

    header.appendChild(titleWrap);
    header.appendChild(count);

    const list = document.createElement('ul');
    list.className = 'mt-3 divide-y divide-navy/[0.06]';

    category.items.forEach((item) => {
      list.appendChild(createMenuRow(item));
    });

    card.appendChild(header);
    card.appendChild(list);

    if (category.note) {
      const note = document.createElement('p');
      note.className = 'mt-4 rounded-lg bg-ivory px-3 py-2 text-xs text-navy-soft border border-navy/10';
      note.textContent = category.note;
      card.appendChild(note);
    }

    board.appendChild(card);
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-menu');
  if (!btn || !drawer) return;

  const links = drawer.querySelectorAll('.mobile-nav-link');

  function toggleMenu(forceState) {
    const isOpen =
      typeof forceState === 'boolean'
        ? forceState
        : drawer.classList.contains('hidden');
    drawer.classList.toggle('hidden', !isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
  }

  btn.addEventListener('click', () => toggleMenu());

  links.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

function initHeroLogoScrollHandoff() {
  const heroLogo = document.getElementById('hero-logo-scroll');
  const navBrand = document.getElementById('navbar-brand');
  if (!heroLogo || !navBrand) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCROLL_RANGE = 220;
  let ticking = false;

  function applyScrollState() {
    ticking = false;
    const y = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const progress = Math.min(1, y / SCROLL_RANGE);

    // Centerpiece scroll-out: opacity 1 -> 0, scale 1 -> 0.82, translateY 0 -> -28px
    const heroOpacity = 1 - progress;
    if (prefersReducedMotion) {
      heroLogo.style.opacity = String(heroOpacity);
      heroLogo.style.transform = 'none';
    } else {
      const heroScale = 1 - 0.18 * progress;
      const heroTranslateY = -28 * progress;
      heroLogo.style.opacity = heroOpacity.toFixed(3);
      heroLogo.style.transform = `translate3d(0, ${heroTranslateY.toFixed(2)}px, 0) scale(${heroScale.toFixed(4)})`;
    }
    heroLogo.style.pointerEvents = progress >= 0.9 ? 'none' : 'auto';

    // Sticky Navbar brand handoff: dimmed/hidden at top, smoothly appears as centerpiece fades
    const navProgress = Math.min(1, Math.max(0, (progress - 0.15) / 0.85));
    navBrand.style.opacity = navProgress.toFixed(3);
    if (!prefersReducedMotion) {
      const navTranslateY = (1 - navProgress) * -4;
      navBrand.style.transform = `translate3d(0, ${navTranslateY.toFixed(2)}px, 0)`;
    }
    navBrand.style.pointerEvents = navProgress > 0.2 ? 'auto' : 'none';
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyScrollState);
    }
  }

  applyScrollState();
  window.addEventListener('scroll', onScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year-now');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderTabs();
  renderMenuBoard();
  initMobileMenu();
  initPhotoModal();
  initHeroLogoScrollHandoff();

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});
