const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const state = {
  screen: 'splash',
  filter: 'all',
  query: '',
  detailId: properties[0].id,
  wishlist: JSON.parse(localStorage.getItem('akata_wishlist') || '[]')
};

const screens = ['splash', 'onboarding', 'home', 'explore', 'detail', 'invest', 'wishlist', 'profile', 'consult'];
const nav = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'explore', label: 'Explore', icon: '⌕' },
  { id: 'invest', label: 'Invest', icon: '▣' },
  { id: 'wishlist', label: 'Wishlist', icon: '♡' },
  { id: 'profile', label: 'Profile', icon: '◌' }
];

function money(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
}

function waUrl(text) {
  return `https://wa.me/${AKATA_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function setScreen(id, options = {}) {
  if (!screens.includes(id)) id = 'home';
  state.screen = id;
  if (options.detailId) state.detailId = options.detailId;
  screens.forEach(s => $(`#${s}`).classList.toggle('active', s === id));
  $('#bottomNav').classList.toggle('hidden', ['splash', 'onboarding'].includes(id));
  $('#waFloat').classList.toggle('hidden', ['splash', 'onboarding', 'detail'].includes(id));
  updateNav();
  renderScreen(id);
  $('main').scrollTop = 0;
}

function updateNav() {
  $('#bottomNav').innerHTML = nav.map(item => `
    <button class="nav-item ${state.screen === item.id ? 'active' : ''}" data-screen="${item.id}">
      <i>${item.icon}</i><span>${item.label}</span>
    </button>
  `).join('');
  $$('.nav-item').forEach(btn => btn.addEventListener('click', () => setScreen(btn.dataset.screen)));
}

function appHeader({ title = '', subtitle = '', back = false } = {}) {
  if (back) {
    return `<div class="screen-title"><button class="back-btn" data-back>‹</button><h2>${title}</h2><button class="icon-btn" data-consult>💬</button></div>`;
  }
  return `
    <div class="header">
      <div class="logo-row">
        <img class="logo" src="assets/img/logo-akata-blue.png" alt="Akata Network">
        <div class="logo-text"><strong>AKATA</strong><span>NETWORK</span></div>
      </div>
      <div class="header-actions"><button class="icon-btn">⌁</button><button class="avatar">B</button></div>
    </div>
    ${title ? `<div class="greeting"><h1>${title}</h1><p>${subtitle}</p></div>` : ''}
  `;
}

function searchBar(value = '') {
  return `<div class="search-wrap"><label class="search"><span>⌕</span><input id="searchInput" placeholder="Search properties, locations..." value="${value}"></label><button class="filter-btn" data-filter-open>☷</button></div>`;
}

function propertyCard(item) {
  const isSaved = state.wishlist.includes(item.id);
  return `
    <article class="property-card" data-detail="${item.id}">
      <img class="thumb" src="${item.image}" alt="${item.title}">
      <div class="card-info">
        <div class="card-top"><span class="verified">${item.status}</span><button class="fav ${isSaved ? 'active' : ''}" data-fav="${item.id}" aria-label="Simpan">♡</button></div>
        <h4>${item.title}</h4>
        <div class="small">⌖ ${item.location}</div>
        <div class="price">${item.priceText}</div>
        <div class="chips"><span class="mini-chip">${catLabel(item.category)}</span><span class="mini-chip">ROI ${item.roi}%</span><span class="mini-chip">${item.area}</span></div>
      </div>
    </article>`;
}

function catLabel(id) {
  return categories.find(c => c.id === id)?.label || id;
}

function filteredProperties() {
  return properties.filter(p => {
    const byCat = state.filter === 'all' || p.category === state.filter;
    const q = state.query.trim().toLowerCase();
    const byQuery = !q || [p.title, p.location, p.category, catLabel(p.category)].join(' ').toLowerCase().includes(q);
    return byCat && byQuery;
  });
}

function renderScreen(id) {
  if (id === 'splash') return renderSplash();
  if (id === 'onboarding') return renderOnboarding();
  if (id === 'home') return renderHome();
  if (id === 'explore') return renderExplore();
  if (id === 'detail') return renderDetail();
  if (id === 'invest') return renderInvest();
  if (id === 'wishlist') return renderWishlist();
  if (id === 'profile') return renderProfile();
  if (id === 'consult') return renderConsult();
}

function bindCommon(root = document) {
  $$('[data-detail]', root).forEach(el => el.addEventListener('click', e => {
    if (e.target.closest('[data-fav]')) return;
    setScreen('detail', { detailId: el.dataset.detail });
  }));
  $$('[data-fav]', root).forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    toggleWishlist(btn.dataset.fav);
  }));
  $$('[data-consult]', root).forEach(btn => btn.addEventListener('click', () => setScreen('consult')));
  $$('[data-back]', root).forEach(btn => btn.addEventListener('click', () => historyBack()));
  const search = $('#searchInput', root);
  if (search) search.addEventListener('input', e => { state.query = e.target.value; renderExploreListOnly(); });
}

function historyBack() {
  if (state.screen === 'detail') setScreen('explore');
  else setScreen('home');
}

function toggleWishlist(id) {
  state.wishlist = state.wishlist.includes(id) ? state.wishlist.filter(x => x !== id) : [...state.wishlist, id];
  localStorage.setItem('akata_wishlist', JSON.stringify(state.wishlist));
  toast(state.wishlist.includes(id) ? 'Properti disimpan ke Wishlist' : 'Properti dihapus dari Wishlist');
  renderScreen(state.screen);
}

function renderSplash() {
  $('#splash').innerHTML = `
    <div class="splash">
      <img class="splash-logo" src="assets/img/logo-akata-blue.png" alt="Akata">
      <h1>AKATA</h1>
      <p>Smart investments.<br>Real growth.</p>
      <button class="btn btn-primary" id="startApp">Get Started →</button>
      <button class="btn btn-outline" id="skipApp">Lanjut tanpa onboarding</button>
    </div>`;
  $('#startApp').addEventListener('click', () => setScreen('onboarding'));
  $('#skipApp').addEventListener('click', () => setScreen('home'));
}

function renderOnboarding() {
  $('#onboarding').innerHTML = `
    <div class="onboarding">
      <div>
        <div class="onboard-visual"><img src="assets/img/hero-property.png" alt="Akata property"></div>
        <div class="onboard-copy">
          <h1>Invest in spaces<br>that shape <span>tomorrow</span></h1>
          <p>Temukan properti premium, analisis potensi ROI, dan hubungi tim Akata langsung melalui WhatsApp.</p>
        </div>
        <div class="replace-note">Catatan custom: semua gambar bisa kamu replace sendiri di folder <b>assets/img</b> tanpa mengubah struktur aplikasi.</div>
      </div>
      <div class="onboard-bottom">
        <button class="btn btn-primary" id="onboardDone">Mulai Sekarang →</button>
        <button class="btn btn-outline" id="viewExplore">Explore Properti</button>
      </div>
    </div>`;
  $('#onboardDone').addEventListener('click', () => setScreen('home'));
  $('#viewExplore').addEventListener('click', () => setScreen('explore'));
}

function renderHome() {
  const featured = properties[1];
  $('#home').innerHTML = `
    ${appHeader({ title: `Good morning, ${AKATA_CONFIG.userName} 👋`, subtitle: AKATA_CONFIG.tagline })}
    ${searchBar('')}
    <section class="hero-card" data-detail="${featured.id}">
      <img src="${featured.image}" alt="${featured.title}">
      <div class="hero-content">
        <span class="eyebrow">Featured Investment</span>
        <h2>${featured.title}</h2>
        <div class="hero-meta"><span>⌖ ${featured.location}</span><span class="pill">${featured.badge}</span></div>
      </div>
    </section>
    <div class="pager"><span class="dot active"></span><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
    <section class="section">
      <div class="section-head"><h3>Property Categories</h3><button class="view-all" data-screen-go="explore">View all</button></div>
      <div class="category-row">${categories.map(cat => `<button class="cat-chip" data-cat="${cat.id}"><span class="cat-icon">${cat.icon}</span><span>${cat.label}</span></button>`).join('')}</div>
    </section>
    <section class="section">
      <div class="section-head"><h3>Investment Highlights</h3><button class="view-all" data-screen-go="invest">View all</button></div>
      <div class="insight-card"><div><h4>${insights[0].title}</h4><p>${insights[0].desc}</p></div><div class="metric"><strong>${insights[0].metric}</strong><span>${insights[0].label}</span></div></div>
    </section>
    <section class="section">
      <div class="section-head"><h3>Recommended Assets</h3><button class="view-all" data-screen-go="explore">View all</button></div>
      <div class="property-list">${properties.slice(0,3).map(propertyCard).join('')}</div>
    </section>`;
  bindCommon($('#home'));
  $('#searchInput').addEventListener('focus', () => setScreen('explore'));
  $$('[data-cat]', $('#home')).forEach(btn => btn.addEventListener('click', () => { state.filter = btn.dataset.cat; setScreen('explore'); }));
  $$('[data-screen-go]', $('#home')).forEach(btn => btn.addEventListener('click', () => setScreen(btn.dataset.screenGo)));
}

function renderExplore() {
  $('#explore').innerHTML = `
    ${appHeader({ title: 'Explore Properties', subtitle: 'Cari properti berdasarkan kategori, lokasi, harga, dan ROI.' })}
    ${searchBar(state.query)}
    <div class="filter-tabs"><button class="tab ${state.filter === 'all' ? 'active' : ''}" data-filter="all">All</button>${categories.map(c => `<button class="tab ${state.filter === c.id ? 'active' : ''}" data-filter="${c.id}">${c.label}</button>`).join('')}</div>
    <div class="sort-row"><span id="resultCount"></span><select id="sortSelect"><option value="roi">ROI tertinggi</option><option value="price-low">Harga terendah</option><option value="price-high">Harga tertinggi</option></select></div>
    <div id="exploreList" class="property-list"></div>`;
  bindCommon($('#explore'));
  $$('.tab', $('#explore')).forEach(btn => btn.addEventListener('click', () => { state.filter = btn.dataset.filter; renderExplore(); }));
  $('#sortSelect').addEventListener('change', renderExploreListOnly);
  renderExploreListOnly();
}

function renderExploreListOnly() {
  const list = $('#exploreList');
  if (!list) return;
  let items = filteredProperties();
  const sort = $('#sortSelect')?.value || 'roi';
  if (sort === 'roi') items = items.sort((a,b) => b.roi - a.roi);
  if (sort === 'price-low') items = items.sort((a,b) => a.price - b.price);
  if (sort === 'price-high') items = items.sort((a,b) => b.price - a.price);
  $('#resultCount').textContent = `${items.length} properti ditemukan`;
  list.innerHTML = items.length ? items.map(propertyCard).join('') : `<div class="empty"><div><div class="cat-icon" style="margin:auto">⌕</div><h3>Tidak ada hasil</h3><p>Coba ubah kategori atau kata pencarian.</p></div></div>`;
  bindCommon(list);
}

function renderDetail() {
  const item = properties.find(p => p.id === state.detailId) || properties[0];
  const saved = state.wishlist.includes(item.id);
  $('#detail').innerHTML = `
    <div class="detail-hero">
      <img src="${item.image}" alt="${item.title}">
      <div class="floating-actions"><button class="back-btn" data-back>‹</button><div class="right"><button class="icon-btn">⇧</button><button class="icon-btn ${saved ? 'active' : ''}" data-fav="${item.id}">♡</button></div></div>
      <span class="gallery-count">1/${item.gallery.length}</span>
    </div>
    <div class="detail-card">
      <span class="verified">${item.status}</span>
      <h2>${item.title}</h2>
      <div class="small">⌖ ${item.location}</div>
      <div class="detail-price">${item.priceText}</div>
      <div class="metric-grid"><div class="metric-box"><span>ROI Projected</span><b>${item.roi}%</b></div><div class="metric-box"><span>Annual Yield</span><b>${item.annualYield}</b></div><div class="metric-box"><span>Payback</span><b>${item.payback}</b></div></div>
      <section class="section"><h3>Investment Overview</h3><p class="small" style="line-height:1.7">${item.overview}</p></section>
      <section class="section"><h3>Property Details</h3><div class="info-list">
        <div class="info-row"><span>Property Type</span><b>${catLabel(item.category)}</b></div>
        <div class="info-row"><span>Land Area</span><b>${item.area}</b></div>
        <div class="info-row"><span>Building Area</span><b>${item.building}</b></div>
        <div class="info-row"><span>Bedrooms</span><b>${item.beds}</b></div>
        <div class="info-row"><span>Bathrooms</span><b>${item.baths}</b></div>
        <div class="info-row"><span>Legal</span><b>${item.legal}</b></div>
      </div></section>
      <section class="section"><h3>Facilities</h3><div class="facility-list">${item.facilities.map(x => `<span class="mini-chip">${x}</span>`).join('')}</div></section>
      <div class="cta-stack"><a class="btn btn-primary" target="_blank" href="${waUrl(`Halo Akata Network, saya tertarik dengan ${item.title} di ${item.location}. Mohon info detailnya.`)}">Contact via WhatsApp 💬</a><button class="btn btn-outline" data-consult>Request More Info ✉</button></div>
    </div>`;
  bindCommon($('#detail'));
}

function renderInvest() {
  $('#invest').innerHTML = `
    ${appHeader({ title: 'Invest Dashboard', subtitle: 'Hitung potensi ROI dan estimasi KPR properti.' })}
    <section class="calculator-card">
      <h3>Simulasi ROI Investasi</h3><p>Masukkan asumsi harga dan pendapatan sewa untuk melihat potensi keuntungan.</p>
      <div class="form-grid">
        <div class="field"><label>Harga Properti</label><input id="roiPrice" type="number" value="2400000000"></div>
        <div class="field"><label>Sewa Bulanan</label><input id="roiRent" type="number" value="28000000"></div>
        <div class="field"><label>Biaya Tahunan</label><input id="roiCost" type="number" value="45000000"></div>
        <button class="btn btn-primary" id="calcRoi">Hitung ROI</button>
      </div><div id="roiResult" class="result-card hidden"></div>
    </section>
    <section class="calculator-card">
      <h3>Kalkulator KPR</h3><p>Estimasi cicilan bulanan berdasarkan harga, DP, tenor, dan bunga bank.</p>
      <div class="form-grid">
        <div class="field"><label>Harga Properti</label><input id="kprPrice" type="number" value="1200000000"></div>
        <div class="field"><label>DP</label><input id="kprDp" type="number" value="240000000"></div>
        <div class="field"><label>Tenor Tahun</label><input id="kprTenor" type="number" value="15"></div>
        <div class="field"><label>Bunga per Tahun (%)</label><input id="kprRate" type="number" value="7.5" step="0.1"></div>
        <button class="btn btn-primary" id="calcKpr">Hitung KPR</button>
      </div><div id="kprResult" class="result-card hidden"></div>
    </section>
    <section class="section"><div class="section-head"><h3>Top Investment</h3><button class="view-all" data-screen-go="explore">Explore</button></div><div class="property-list">${properties.slice(0,3).map(propertyCard).join('')}</div></section>`;
  bindCommon($('#invest'));
  $('#calcRoi').addEventListener('click', calcRoi);
  $('#calcKpr').addEventListener('click', calcKpr);
  $('[data-screen-go]', $('#invest')).addEventListener('click', () => setScreen('explore'));
}

function calcRoi() {
  const price = Number($('#roiPrice').value || 0);
  const rent = Number($('#roiRent').value || 0);
  const cost = Number($('#roiCost').value || 0);
  const net = rent * 12 - cost;
  const roi = price ? (net / price) * 100 : 0;
  const payback = net > 0 ? price / net : 0;
  $('#roiResult').classList.remove('hidden');
  $('#roiResult').innerHTML = `<span>ROI Tahunan</span><b>${roi.toFixed(2)}%</b><p class="small">Cashflow bersih ${money(net)}/tahun · Estimasi balik modal ${payback.toFixed(1)} tahun.</p>`;
}

function calcKpr() {
  const price = Number($('#kprPrice').value || 0);
  const dp = Number($('#kprDp').value || 0);
  const tenor = Number($('#kprTenor').value || 0) * 12;
  const rate = Number($('#kprRate').value || 0) / 100 / 12;
  const principal = Math.max(price - dp, 0);
  const monthly = rate ? principal * rate * Math.pow(1 + rate, tenor) / (Math.pow(1 + rate, tenor) - 1) : principal / tenor;
  $('#kprResult').classList.remove('hidden');
  $('#kprResult').innerHTML = `<span>Estimasi Cicilan</span><b>${money(monthly)}/bulan</b><p class="small">Plafon pinjaman ${money(principal)} · estimasi penghasilan ideal min. ${money(monthly / .3)}/bulan.</p>`;
}

function renderWishlist() {
  const items = properties.filter(p => state.wishlist.includes(p.id));
  $('#wishlist').innerHTML = `
    ${appHeader({ title: 'Wishlist', subtitle: 'Properti yang kamu simpan untuk dibandingkan nanti.' })}
    ${items.length ? `<div class="property-list">${items.map(propertyCard).join('')}</div>` : `<div class="empty"><div><div class="cat-icon" style="margin:auto">♡</div><h3>Belum ada properti tersimpan</h3><p>Simpan properti favorit agar mudah dibandingkan nanti.</p><button class="btn btn-primary" id="emptyExplore">Explore Properties</button></div></div>`}`;
  bindCommon($('#wishlist'));
  $('#emptyExplore')?.addEventListener('click', () => setScreen('explore'));
}

function renderProfile() {
  $('#profile').innerHTML = `
    ${appHeader({ title: 'Profile', subtitle: 'Atur preferensi investasi dan konsultasi.' })}
    <div class="profile-panel"><div class="avatar">B</div><div><h3 style="margin:0 0 4px">Brian Putra</h3><p class="small" style="margin:0">Investor · Buyer · Solo, Jawa Tengah</p></div></div>
    <div class="menu-list">
      <div class="menu-row"><span>Investment Preference</span><b>›</b></div>
      <div class="menu-row"><span>Consultation History</span><b>›</b></div>
      <div class="menu-row"><span>Saved Searches</span><b>›</b></div>
      <div class="menu-row"><span>Help Center</span><b>›</b></div>
      <div class="menu-row"><span>Settings</span><b>›</b></div>
    </div>
    <section class="section"><div class="insight-card"><div><h4>Siap cari properti terbaik?</h4><p>Konsultasikan kebutuhan, budget, dan lokasi incaran Anda.</p></div><button class="icon-btn" data-consult>💬</button></div></section>`;
  bindCommon($('#profile'));
}

function renderConsult() {
  $('#consult').innerHTML = `
    ${appHeader({ title: 'Konsultasi', back: true })}
    <section class="calculator-card"><h3>Form Konsultasi Properti</h3><p>Isi singkat, lalu aplikasi akan membuat pesan WhatsApp otomatis.</p>
      <div class="form-grid">
        <div class="field"><label>Nama</label><input id="csName" value="Brian"></div>
        <div class="field"><label>Kebutuhan</label><select id="csNeed"><option>Investasi properti</option><option>Beli rumah</option><option>Cari villa</option><option>Cari kos</option><option>Konsultasi KPR</option><option>Jual properti</option></select></div>
        <div class="field"><label>Budget</label><input id="csBudget" placeholder="Contoh: 1 - 3 Miliar"></div>
        <div class="field"><label>Lokasi Incaran</label><input id="csLoc" placeholder="Contoh: Solo, Jogja, Bali"></div>
        <div class="field"><label>Catatan</label><textarea id="csNote" placeholder="Tulis kebutuhan tambahan..."></textarea></div>
        <button class="btn btn-primary" id="sendConsult">Lanjut ke WhatsApp 💬</button>
      </div>
    </section>`;
  bindCommon($('#consult'));
  $('#sendConsult').addEventListener('click', () => {
    const text = `Halo Akata Network, saya ingin konsultasi properti.\n\nNama: ${$('#csName').value}\nKebutuhan: ${$('#csNeed').value}\nBudget: ${$('#csBudget').value || '-'}\nLokasi incaran: ${$('#csLoc').value || '-'}\nCatatan: ${$('#csNote').value || '-'}`;
    window.open(waUrl(text), '_blank');
  });
}

$('#waFloat').addEventListener('click', () => setScreen('consult'));

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

setTimeout(() => setScreen('splash'), 0);
