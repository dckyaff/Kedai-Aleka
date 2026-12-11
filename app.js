/**
 * Kedai Aleka | Interactive Menu Board, Photo Modal, Scroll-Reveal & Logo Handoff
 * Crafted & Developed by M Dicky Affandi (https://dickyaffandi.my.id/)
 */

const WA_BASE_URL = 'https://wa.me/628115523119';

const MENU_CATEGORIES = [
  {
    id: 'kopi',
    label: 'Kopi',
    title: 'KOPI',
    note: '*Untuk biji kopi Americano menyesuaikan permintaan (tersedia sajian panas maupun dingin)',
    items: [
      {
        name: 'Americano',
        price: 'Rp10.000',
        desc: 'Seduhan espresso murni dengan air dingin atau panas yang ringan, cocok untuk teman fokus kerja.',
      },
      {
        name: 'Kopi Gula Aren',
        price: 'Rp12.000',
        desc: 'Kopi hitam dengan manis alami gula aren tanpa tambahan susu.',
      },
      {
        name: 'Kopi Aleka',
        price: 'Rp15.000',
        badge: 'Andalan',
        photo: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
        desc: 'Perpaduan espresso seimbang dan susu lembut dengan rasa manis yang pas, cocok menemani aktivitas dari pagi hingga malam.',
      },
      {
        name: 'Avocado Kopi',
        price: 'Rp20.000',
        desc: 'Kopi susu dengan paduan rasa alpukat yang lembut dan gurih di tenggorokan.',
      },
      {
        name: 'Kopi Susu Gula Aren',
        price: 'Rp15.000',
        badge: 'Favorit',
        photo: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
        desc: 'Espresso, susu segar, dan manis gula aren yang lembut serta tidak bikin enek.',
      },
      {
        name: 'Kopi Susu Pandan',
        price: 'Rp15.000',
        desc: 'Kopi susu dingin dengan aroma pandan wangi yang menenangkan.',
      },
      {
        name: 'Butterscotch Latte',
        price: 'Rp15.000',
        desc: 'Perpaduan lembut espresso, susu segar, dan manis karamel butterscotch.',
      },
      {
        name: 'Butterscotch Sea Salt',
        price: 'Rp20.000',
        badge: 'Andalan',
        desc: 'Manis karamel butterscotch dingin yang berpadu dengan krim sea salt gurih dan taburan crumble renyah.',
      },
      {
        name: 'Orange Americano',
        price: 'Rp15.000',
        desc: 'Perasan jeruk segar bertemu espresso dingin yang ringan, pas diminum saat cuaca terik.',
      },
      {
        name: 'Lemon Americano',
        price: 'Rp15.000',
        desc: 'Espresso dingin dengan sentuhan asam segar lemon untuk mengembalikan semangat di sore hari.',
      },
      {
        name: 'Berry Americano',
        price: 'Rp15.000',
        badge: 'Baru',
        photo: 'https://images.unsplash.com/photo-1789095904590-b0a1950ca5dc?auto=format&fit=crop&w=900&q=80',
        desc: 'Seduhan espresso dengan sirup berry segar dan air dingin, rasa asam-manis buah yang ringan.',
      },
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
      {
        name: 'Matcha',
        price: 'Rp20.000',
        badge: 'Favorit',
        photo: 'https://images.unsplash.com/photo-1751563721808-3b81940b88f7?auto=format&fit=crop&w=900&q=80',
        desc: 'Teh hijau matcha yang pekat berpadu susu segar dingin yang lembut.',
      },
      { name: 'Matcha Sea Salt', price: 'Rp25.000' },
      { name: 'Milo Cream', price: 'Rp20.000' },
      {
        name: 'Chocolate',
        price: 'Rp25.000',
        photo: 'https://images.unsplash.com/photo-1634112957296-3f60457b21e6?auto=format&fit=crop&w=900&q=80',
        desc: 'Cokelat pekat dengan susu dingin yang lembut, manisnya pas untuk menemani segala suasana.',
      },
      {
        name: 'Blue Sky',
        price: 'Rp20.000',
        badge: 'Baru',
        photo: 'https://images.unsplash.com/photo-1776956190797-00463b7918f1?auto=format&fit=crop&w=900&q=80',
        desc: 'Minuman segar berwarna biru cerah dengan perpaduan rasa jeruk sitrus dan soda lembut yang menyegarkan.',
      },
    ],
  },
  {
    id: 'milk-series',
    label: 'Milk Series',
    title: 'MILK SERIES',
    items: [
      {
        name: 'Red Velvet',
        price: 'Rp20.000',
        badge: 'Favorit',
        photo: 'https://images.unsplash.com/photo-1744144497239-87dd0aa0a76c?auto=format&fit=crop&w=900&q=80',
        desc: 'Susu segar dingin berpadu saus red velvet kaya rasa dengan manis lembut yang pas.',
      },
      { name: 'Butterscotch Milk', price: 'Rp20.000' },
      { name: 'Orange Milk', price: 'Rp20.000' },
      { name: 'Lemon Milk', price: 'Rp20.000' },
      {
        name: 'Taro Milk',
        price: 'Rp20.000',
        badge: 'Favorit',
        photo: 'https://images.unsplash.com/photo-1680824131171-d4f39f51bf4b?auto=format&fit=crop&w=900&q=80',
        desc: 'Susu dingin yang lembut dengan rasa talas manis, pilihan pas saat ingin rehat sejenak dari kopi.',
      },
    ],
  },
  {
    id: 'makanan-ringan',
    label: 'Makanan Ringan',
    title: 'MAKANAN RINGAN',
    items: [
      { name: 'Martabak Mini (1 pcs)', price: 'Rp4.000' },
      { name: 'Martabak Mini (1 porsi isi 5)', price: 'Rp20.000' },
      {
        name: 'Roti Bakar',
        price: 'Rp15.000',
        photo: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
        desc: 'Roti panggang renyah dengan olesan manis gurih, teman nikmat untuk secangkir kopi.',
      },
      { name: 'Pisang Keju', price: 'Rp15.000' },
      { name: 'Tempe Mendoan', price: 'Rp15.000' },
      { name: 'Kentang', price: 'Rp15.000' },
      { name: 'Nugget', price: 'Rp15.000' },
      { name: 'Sosis', price: 'Rp15.000' },
      { name: 'Otak Otak', price: 'Rp15.000' },
      {
        name: 'Tahu Cabe Garam',
        price: 'Rp15.000',
        badge: 'Baru',
        photo: 'https://images.unsplash.com/photo-1757445060102-5a2de67e1af9?auto=format&fit=crop&w=900&q=80',
        desc: 'Potongan tahu goreng garing di luar dan lembut di dalam, ditumis dengan bawang putih, cabai iris, dan bumbu gurih.',
      },
      {
        name: 'Mix Platter (kentang, nugget, sosis, otak-otak)',
        price: 'Rp30.000',
        badge: 'Andalan',
        photo: 'https://images.unsplash.com/photo-1627378378952-a736d8e12219?auto=format&fit=crop&w=900&q=80',
        desc: 'Seporsi lengkap isi kentang goreng, nugget, sosis, dan otak-otak renyah. Cocok ditaruh di tengah meja untuk dibagi bareng teman.',
      },
    ],
  },
  {
    id: 'makanan-berat',
    label: 'Makanan Berat',
    title: 'MAKANAN BERAT',
    items: [
      {
        name: 'Ayam Geprek + Nasi',
        price: 'Rp15.000',
        badge: 'Favorit',
        photo: 'https://images.unsplash.com/photo-1791800935942-72ce26ebc0b2?auto=format&fit=crop&w=900&q=80',
        desc: 'Ayam goreng renyah dengan sambal bawang pedas gurih dan nasi putih porsi pas untuk makan siang.',
      },
      { name: 'Ayam Lalapan + Nasi', price: 'Rp20.000' },
      {
        name: 'Mie Goreng',
        price: 'Rp10.000',
        photo: 'https://images.unsplash.com/photo-1462618521524-07d259ab774a?auto=format&fit=crop&w=900&q=80',
        desc: 'Mie goreng rumahan berbumbu gurih-pedas yang mengenyangkan kapan saja.',
      },
      { name: 'Mie Goreng + Telur', price: 'Rp15.000' },
    ],
  },
  {
    id: 'add-on',
    label: 'Add-On',
    title: 'ADD-ON',
    items: [
      { name: 'Espresso', price: 'Rp5.000' },
      { name: 'Sugar', price: 'Rp5.000' },
      { name: 'Caramel syrup', price: 'Rp5.000' },
      { name: 'Crumble', price: 'Rp5.000' },
    ],
  },
];

// Showcase item spotlights (links Best Seller cards to the interactive detail modal)
const SPOTLIGHT_ITEMS = {
  'kopi-aleka': {
    name: 'Kopi Aleka',
    category: 'Kopi | Andalan',
    price: 'Rp15.000',
    photo: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
    desc: 'Perpaduan espresso seimbang dan susu lembut dengan rasa manis yang pas, cocok menemani aktivitas dari pagi hingga malam.',
  },
  'butterscotch-sea-salt': {
    name: 'Butterscotch Sea Salt',
    category: 'Kopi | Andalan',
    price: 'Rp20.000',
    photo: 'https://images.unsplash.com/photo-1662047102608-a6f2e492411f?auto=format&fit=crop&w=900&q=80',
    desc: 'Manis karamel butterscotch dingin yang berpadu dengan krim sea salt gurih dan taburan crumble renyah di atasnya.',
  },
  'taro-milk': {
    name: 'Taro Milk',
    category: 'Milk Series | Favorit',
    price: 'Rp20.000',
    photo: 'https://images.unsplash.com/photo-1680824131171-d4f39f51bf4b?auto=format&fit=crop&w=900&q=80',
    desc: 'Susu dingin yang lembut dengan rasa talas manis. Pilihan segar saat sedang ingin rehat sejenak dari kopi.',
  },
  'mix-platter': {
    name: 'Mix Platter',
    category: 'Makanan Ringan | Teman Berbagi',
    price: 'Rp30.000',
    photo: 'https://images.unsplash.com/photo-1627378378952-a736d8e12219?auto=format&fit=crop&w=900&q=80',
    desc: 'Seporsi lengkap isi kentang goreng, nugget, sosis, dan otak-otak renyah. Cocok ditaruh di tengah meja untuk dibagi bareng teman.',
  },
};

const SPECIAL_SHOWCASE_ITEMS = [
  {
    name: 'Hot Americano',
    category: 'Kopi Panas',
    price: 'Rp10.000',
    badge: 'Sajian Panas',
    photo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    desc: 'Seduhan espresso panas dengan pilihan biji kopi sesuai permintaan, teman tenang untuk pagi atau malam hari.',
  },
  {
    name: 'Kemasan Botol 1 Liter',
    category: 'Varian Keluarga',
    price: 'Tanya via WhatsApp',
    badge: 'Stok Rumah',
    photo: 'https://images.unsplash.com/photo-1777464026595-2521bb394fab?auto=format&fit=crop&w=900&q=80',
    desc: 'Tersedia dalam kemasan botol 1 liter untuk dinikmati bersama keluarga di rumah atau teman sekantor. Hubungi kami untuk pilihan varian yang tersedia.',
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

function buildWhatsAppOrderUrl(itemName) {
  const text = `Halo Kedai Aleka, saya ingin pesan ${itemName}. Apakah tersedia hari ini?`;
  return `${WA_BASE_URL}?text=${encodeURIComponent(text)}`;
}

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
      ? 'inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-ivory shadow-soft transition-colors duration-150 ease-aleka focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
      : 'inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-navy/15 bg-paper px-4 py-2 text-sm font-medium text-navy-soft transition-colors duration-150 ease-aleka hover:border-caramel hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = tab.label;
    button.appendChild(labelSpan);

    if (typeof tab.count === 'number') {
      const countSpan = document.createElement('span');
      countSpan.textContent = String(tab.count);
      countSpan.className = isActive
        ? 'text-xs tabular-nums text-cream/80'
        : 'text-xs tabular-nums text-navy-muted';
      button.appendChild(countSpan);
    }

    button.addEventListener('click', () => {
      if (activeCategoryId === tab.id) return;
      activeCategoryId = tab.id;
      renderTabs();
      renderMenuBoard(true);
    });

    tabsContainer.appendChild(button);
  });
}

function openPhotoModal(item) {
  const modal = document.getElementById('photo-modal');
  const panel = document.getElementById('photo-modal-panel');
  const img = document.getElementById('photo-modal-img');
  const catEl = document.getElementById('photo-modal-category');
  const title = document.getElementById('photo-modal-title');
  const price = document.getElementById('photo-modal-price');
  const desc = document.getElementById('photo-modal-desc');
  const waBtn = document.getElementById('photo-modal-wa');
  if (!modal || !img || !title || !price || !item.photo) return;

  img.src = item.photo;
  img.alt = `Foto ${item.name} dari Kedai Aleka`;
  if (catEl) {
    catEl.textContent = item.category || 'Menu Kedai Aleka';
  }
  title.textContent = item.name;
  price.textContent = item.price || '';
  if (desc) {
    desc.textContent =
      item.desc || 'Disiapkan langsung di dapur Kedai Aleka Batu-Batu.';
  }
  if (waBtn) {
    waBtn.href = buildWhatsAppOrderUrl(item.name);
  }

  if (panel) {
    panel.classList.remove('modal-panel-enter');
    void panel.offsetWidth;
    panel.classList.add('modal-panel-enter');
  }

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

  // Wire Best Seller spotlight cards in #menu-andalan
  document.querySelectorAll('[data-spotlight-item]').forEach((cardBtn) => {
    cardBtn.addEventListener('click', () => {
      const key = cardBtn.getAttribute('data-spotlight-item');
      if (key && SPOTLIGHT_ITEMS[key]) {
        openPhotoModal(SPOTLIGHT_ITEMS[key]);
      }
    });
  });
}

function createVisualMiniCard(item, categoryLabel) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', `Lihat detail ${item.name}`);
  btn.className =
    'group flex flex-col overflow-hidden rounded-xl border border-navy/12 bg-ivory p-2 text-left transition-[transform,border-color] duration-200 ease-aleka hover:-translate-y-0.5 hover:border-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy';

  const mediaWrap = document.createElement('div');
  mediaWrap.className = 'relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-cream';

  const img = document.createElement('img');
  img.src = item.photo;
  img.alt = item.name;
  img.loading = 'lazy';
  img.className =
    'h-full w-full object-cover transition-transform duration-300 ease-aleka group-hover:scale-105';
  mediaWrap.appendChild(img);

  if (item.badge) {
    const badge = document.createElement('span');
    badge.textContent = item.badge;
    badge.className =
      'absolute top-1.5 left-1.5 rounded bg-caramel px-2 py-0.5 text-[10px] font-semibold text-navy shadow-soft';
    mediaWrap.appendChild(badge);
  }

  const body = document.createElement('div');
  body.className = 'flex flex-1 flex-col justify-between gap-0.5 px-0.5 pt-2 pb-0.5';

  const nameEl = document.createElement('p');
  nameEl.className = 'text-xs font-semibold leading-snug text-navy line-clamp-2';
  nameEl.textContent = item.name;

  const priceEl = document.createElement('p');
  priceEl.className = 'text-xs font-semibold text-caramel-ink tabular-nums';
  priceEl.textContent = item.price;

  body.appendChild(nameEl);
  body.appendChild(priceEl);

  btn.appendChild(mediaWrap);
  btn.appendChild(body);

  btn.addEventListener('click', () => {
    openPhotoModal({
      ...item,
      category: categoryLabel,
    });
  });

  return btn;
}

function createMenuRow(item, categoryLabel) {
  const li = document.createElement('li');
  li.className = 'flex items-baseline justify-between py-2 text-sm sm:text-[15px]';

  const leftWrap = document.createElement('span');
  leftWrap.className = 'min-w-0 pr-1 font-medium leading-snug text-navy';

  if (item.photo) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className =
      'inline-flex items-center gap-1.5 rounded text-left font-medium text-navy underline decoration-navy/25 underline-offset-4 transition-colors duration-150 hover:text-caramel-ink hover:decoration-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy';
    trigger.textContent = item.name;
    trigger.addEventListener('click', () => {
      openPhotoModal({
        ...item,
        category: categoryLabel,
      });
    });
    leftWrap.appendChild(trigger);
  } else {
    leftWrap.textContent = item.name;
  }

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

function renderMenuBoard(animateChange = false) {
  const board = document.getElementById('menu-board');
  if (!board) return;

  const isSingleView = activeCategoryId !== 'semua';
  const visibleCategories = isSingleView
    ? MENU_CATEGORIES.filter((cat) => cat.id === activeCategoryId)
    : MENU_CATEGORIES;

  board.className = isSingleView
    ? 'mt-8 max-w-3xl'
    : 'mt-8 columns-1 gap-6 lg:columns-2';

  board.innerHTML = '';

  visibleCategories.forEach((category, idx) => {
    const card = document.createElement('section');
    card.className =
      'mb-6 break-inside-avoid flex flex-col rounded-2xl border border-navy/12 bg-paper p-5 shadow-card sm:p-6' +
      (animateChange ? ' board-fade-in' : '');
    if (animateChange) {
      card.style.animationDelay = `${idx * 45}ms`;
    }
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
    card.appendChild(header);

    // Compact visual mini-cards grid (2-3 featured photo items per category)
    const photoItems = category.items.filter((item) => Boolean(item.photo));
    if (photoItems.length > 0) {
      const visualGrid = document.createElement('div');
      visualGrid.className =
        photoItems.length === 2
          ? 'mt-4 grid grid-cols-2 gap-3'
          : 'mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3';

      photoItems.forEach((item) => {
        visualGrid.appendChild(createVisualMiniCard(item, category.label));
      });
      card.appendChild(visualGrid);
    }

    // Classic dotted-leaders list showing complete category items & prices
    if (photoItems.length > 0) {
      const listHeading = document.createElement('p');
      listHeading.className = 'mt-4 text-xs font-semibold text-navy-muted';
      listHeading.textContent = 'Daftar lengkap & harga';
      card.appendChild(listHeading);
    }

    const list = document.createElement('ul');
    list.className =
      (photoItems.length > 0 ? 'mt-1.5' : 'mt-3') +
      ' divide-y divide-navy/[0.06]';

    category.items.forEach((item) => {
      list.appendChild(createMenuRow(item, category.label));
    });

    card.appendChild(list);

    if (category.note) {
      const note = document.createElement('p');
      note.className =
        'mt-4 rounded-lg border border-navy/10 bg-ivory px-3 py-2 text-xs text-navy-soft';
      note.textContent = category.note;
      card.appendChild(note);
    }

    board.appendChild(card);
  });
}

function renderSpecialShowcase() {
  const grid = document.getElementById('special-menu-grid');
  if (!grid) return;

  grid.innerHTML = '';

  SPECIAL_SHOWCASE_ITEMS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      'group flex flex-col overflow-hidden rounded-2xl border border-navy/12 bg-paper p-3 text-left shadow-card transition-[transform,border-color] duration-200 ease-aleka hover:-translate-y-1 hover:border-caramel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:flex-row sm:items-center sm:gap-4';

    const media = document.createElement('div');
    media.className = 'relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-ivory sm:w-44';

    const img = document.createElement('img');
    img.src = item.photo;
    img.alt = item.name;
    img.loading = 'lazy';
    img.className =
      'h-full w-full object-cover transition-transform duration-300 ease-aleka group-hover:scale-[1.04]';
    media.appendChild(img);

    if (item.badge) {
      const badge = document.createElement('span');
      badge.textContent = item.badge;
      badge.className =
        'absolute top-2.5 left-2.5 rounded-md bg-navy px-2.5 py-1 text-xs font-medium text-ivory';
      media.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'flex flex-1 flex-col justify-between px-1 pt-3 pb-1 sm:py-1';

    const top = document.createElement('div');
    const row = document.createElement('div');
    row.className = 'flex items-baseline justify-between gap-2';

    const title = document.createElement('h4');
    title.className = 'font-display text-lg font-medium text-navy';
    title.textContent = item.name;

    const price = document.createElement('span');
    price.className = 'shrink-0 text-xs font-semibold text-caramel-ink tabular-nums';
    price.textContent = item.price;

    row.appendChild(title);
    row.appendChild(price);

    const desc = document.createElement('p');
    desc.className = 'mt-1.5 text-sm leading-6 text-navy-soft';
    desc.textContent = item.desc;

    top.appendChild(row);
    top.appendChild(desc);
    body.appendChild(top);

    btn.appendChild(media);
    btn.appendChild(body);
    btn.addEventListener('click', () => openPhotoModal(item));

    grid.appendChild(btn);
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (items.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  items.forEach((el) => observer.observe(el));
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
  renderMenuBoard(false);
  renderSpecialShowcase();
  initMobileMenu();
  initPhotoModal();
  initScrollReveal();
  initHeroLogoScrollHandoff();

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  console.info('Kedai Aleka | Crafted by M Dicky Affandi (https://dickyaffandi.my.id/)');
});
