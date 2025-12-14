const LS_CART = 'bahia_cart'
const LS_FAVS = 'bahia_favs'
const LS_PRODUCTS = 'bahia_products'
const LS_SOCIAL = 'bahia_social'
const LS_USER = 'bahia_user'
const LS_OPEN_ADMIN = 'bahia_open_admin'
const LS_LANG = 'bahia_lang'
const LS_THEME = 'bahia_theme'
const LS_COUPONS = 'bahia_coupons'
const LS_BANNER = 'bahia_banner'
const LS_APPLIED_COUPON = 'bahia_applied_coupon'
const currency = x => `${x.toFixed(2)} ر.س`

let products = [
  {id:'p1', title:'غسول لطيف للوجه', brand:'Bahia', price:39, category:'منظفات', image:'assets/product.svg', tags:['trend'], rating:4.8},
  {id:'p2', title:'تونر موازن للبشرة', brand:'Bahia', price:45, category:'تونر', image:'assets/product.svg', tags:['new'], rating:4.6},
  {id:'p3', title:'سيروم فيتامين سي', brand:'Bahia', price:99, category:'سيروم', image:'assets/product.svg', tags:['trend','best'], rating:4.9},
  {id:'p4', title:'مرطب يومي خفيف', brand:'Bahia', price:79, category:'مرطبات', image:'assets/product.svg', tags:['best'], rating:4.7},
  {id:'p5', title:'واقي شمس SPF50', brand:'Bahia', price:89, category:'واقي شمس', image:'assets/product.svg', tags:['best','trend'], rating:4.8},
  {id:'p6', title:'قناع طين منقي', brand:'Bahia', price:55, category:'أقنعة', image:'assets/product.svg', tags:['new'], rating:4.5},
  {id:'p7', title:'جهاز تنظيف سونيك', brand:'Bahia', price:199, category:'أجهزة', image:'assets/product.svg', tags:['trend'], rating:4.6},
  {id:'p8', title:'سيروم هيالورونيك', brand:'Bahia', price:109, category:'سيروم', image:'assets/product.svg', tags:['new','best'], rating:4.8}
]

const el = id => document.getElementById(id)
const trendGrid = el('trendGrid')
const bestGrid = el('bestGrid')
const newGrid = el('newGrid')
const searchInput = el('searchInput')
const cartBtn = el('cartBtn')
const adminBtn = el('adminBtn')
const langSelect = el('langSelect')
const themeBtn = el('themeBtn')
const themeLabel = el('themeLabel')
const favBtn = el('favBtn')
const cartCount = el('cartCount')
const favCount = el('favCount')
const cartDrawer = el('cartDrawer')
const adminPanel = el('adminPanel')
const overlay = el('overlay')
const closeCart = el('closeCart')
const closeAdmin = el('closeAdmin')
const cartItemsEl = el('cartItems')
const cartTotalEl = el('cartTotal')
const checkoutBtn = el('checkoutBtn')
const adminList = el('adminList')
const prodForm = el('prodForm')
const pfId = el('pfId')
const pfTitle = el('pfTitle')
const pfBrand = el('pfBrand')
const pfPrice = el('pfPrice')
const pfCategory = el('pfCategory')
const pfImage = el('pfImage')
const pfTagTrend = el('pfTagTrend')
const pfTagBest = el('pfTagBest')
const pfTagNew = el('pfTagNew')
const resetDefaultsBtn = el('resetDefaultsBtn')
const saveSocialBtn = el('saveSocialBtn')
const pfWhatsapp = el('pfWhatsapp')
const pfEmail = el('pfEmail')
const pfInstagram = el('pfInstagram')
const pfTikTok = el('pfTikTok')
const pfSnapchat = el('pfSnapchat')
const pfTwitter = el('pfTwitter')
const pfFacebook = el('pfFacebook')
const pfYouTube = el('pfYouTube')
const socialIcons = el('socialIcons')
const contactEmail = el('contactEmail')
const contactPhone = el('contactPhone')
const whatsappFloat = el('whatsappFloat')
const pfPromoText = el('pfPromoText')
const savePromoBtn = el('savePromoBtn')
const pfPromoActive = el('pfPromoActive')
const pfPromoSpeed = el('pfPromoSpeed')
const pfCouponCode = el('pfCouponCode')
const pfCouponType = el('pfCouponType')
const pfCouponValue = el('pfCouponValue')
const pfCouponActive = el('pfCouponActive')
const addCouponBtn = el('addCouponBtn')
const couponList = el('couponList')
const promoBar = el('promoBar')
const promoText = el('promoText')
const couponInput = el('couponInput')
const applyCouponBtn = el('applyCouponBtn')
const couponMsg = el('couponMsg')
const discountRow = el('discountRow')
const discountLabelEl = el('discountLabel')
const discountAmountEl = el('discountAmount')

let state = {
  cat: 'all',
  q: '',
  cart: [],
  favs: [],
  lang: 'ar',
  theme: 'dark',
  appliedCoupon: null
}
let user = null
let social = {
  whatsapp: '966548323338',
  email: 'wdahta999@gmail.com',
  instagram: '',
  tiktok: '',
  snapchat: '',
  twitter: '',
  facebook: '',
  youtube: ''
}
let coupons = []
let banner = { text: 'عروض وخصومات بمناسبة العام الجديد', active: true, speed: 14 }
const i18n = {
  ar: {
    searchPlaceholder: 'ابحثي عن منتج...',
    favorite: 'المفضلة',
    heroTitle: 'ســر العناية اليومية لبشرتك',
    heroSubtitle: 'عناية متكاملة بمنتجات أصلية 100%',
    ctaShopNow: 'تسوّقي الآن',
    ctaViewOffers: 'تصفح العروض',
    trendTitle: 'المنتجات الترند',
    bestTitle: 'الأكثر مبيعاً',
    newTitle: 'وصل حديثاً',
    viewAll: 'عرض الكل',
    cartTitle: 'سلة التسوق',
    totalLabel: 'الإجمالي',
    checkout: 'إتمام الطلب',
    brandTagline: 'أفضل ماركات العناية بالبشرة بين يديك',
    footerQuickLinks: 'روابط سريعة',
    linkTrendTxt: 'ترند',
    linkBestTxt: 'الأكثر مبيعاً',
    linkNewTxt: 'وصل حديثاً',
    footTrustTitle: 'ثقة وجودة',
    trustItem1: 'منتجات أصلية 100%',
    trustItem2: 'دفع آمن',
    trustItem3: 'توصيل سريع',
    paymentMethods: 'وسائل الدفع',
    tagTrend: 'ترند',
    tagBest: 'الأكثر مبيعاً',
    tagNew: 'وصل حديثاً',
    themeDay: 'وضع النهار',
    themeNight: 'وضع الليل',
    cat_all: 'الكل',
    "cat_منظفات": 'منظفات',
    "cat_تونر": 'تونر',
    "cat_سيروم": 'سيروم',
    "cat_مرطبات": 'مرطبات',
    "cat_واقي شمس": 'واقي شمس',
    "cat_أقنعة": 'أقنعة',
    "cat_أجهزة": 'أجهزة'
  },
  en: {
    searchPlaceholder: 'Search for a product...',
    favorite: 'Favorite',
    heroTitle: 'The secret of daily skincare',
    heroSubtitle: 'Complete care with 100% authentic products',
    ctaShopNow: 'Shop Now',
    ctaViewOffers: 'View Offers',
    trendTitle: 'Trending Products',
    bestTitle: 'Best Sellers',
    newTitle: 'New Arrivals',
    viewAll: 'View All',
    cartTitle: 'Shopping Cart',
    totalLabel: 'Total',
    checkout: 'Checkout',
    brandTagline: 'Best skincare brands at your fingertips',
    footerQuickLinks: 'Quick Links',
    linkTrendTxt: 'Trending',
    linkBestTxt: 'Best Sellers',
    linkNewTxt: 'New Arrivals',
    footTrustTitle: 'Trust & Quality',
    trustItem1: '100% Authentic Products',
    trustItem2: 'Secure Payment',
    trustItem3: 'Fast Delivery',
    paymentMethods: 'Payment Methods',
    tagTrend: 'Trending',
    tagBest: 'Best Seller',
    tagNew: 'New',
    themeDay: 'Day Mode',
    themeNight: 'Night Mode',
    cat_all: 'All',
    "cat_منظفات": 'Cleansers',
    "cat_تونر": 'Toners',
    "cat_سيروم": 'Serums',
    "cat_مرطبات": 'Moisturizers',
    "cat_واقي شمس": 'Sunscreen',
    "cat_أقنعة": 'Masks',
    "cat_أجهزة": 'Devices'
  }
  ,
  fr: {
    searchPlaceholder: 'Rechercher un produit...',
    favorite: 'Favori',
    heroTitle: 'Le secret du soin quotidien',
    heroSubtitle: 'Soin complet avec des produits 100% authentiques',
    ctaShopNow: 'Acheter maintenant',
    ctaViewOffers: 'Voir les offres',
    trendTitle: 'Produits tendance',
    bestTitle: 'Meilleures ventes',
    newTitle: 'Nouveautés',
    viewAll: 'Voir tout',
    cartTitle: 'Panier',
    totalLabel: 'Total',
    checkout: 'Commander',
    brandTagline: 'Les meilleures marques de soin à portée de main',
    footerQuickLinks: 'Liens rapides',
    linkTrendTxt: 'Tendance',
    linkBestTxt: 'Meilleures ventes',
    linkNewTxt: 'Nouveautés',
    footTrustTitle: 'Confiance & Qualité',
    trustItem1: 'Produits 100% authentiques',
    trustItem2: 'Paiement sécurisé',
    trustItem3: 'Livraison rapide',
    paymentMethods: 'Moyens de paiement',
    tagTrend: 'Tendance',
    tagBest: 'Best seller',
    tagNew: 'Nouveau',
    themeDay: 'Mode jour',
    themeNight: 'Mode nuit',
    cat_all: 'Tout',
    "cat_منظفات": 'Nettoyants',
    "cat_تونر": 'Toniques',
    "cat_سيروم": 'Sérums',
    "cat_مرطبات": 'Hydratants',
    "cat_واقي شمس": 'Écran solaire',
    "cat_أقنعة": 'Masques',
    "cat_أجهزة": 'Appareils'
  }
}
function t(k) {
  const dict = i18n[state.lang] || i18n.ar
  return dict[k] || k
}

function loadState() {
  try {
    const c = JSON.parse(localStorage.getItem(LS_CART) || '[]')
    const f = JSON.parse(localStorage.getItem(LS_FAVS) || '[]')
    const p = JSON.parse(localStorage.getItem(LS_PRODUCTS) || 'null')
    const s = JSON.parse(localStorage.getItem(LS_SOCIAL) || 'null')
    user = JSON.parse(localStorage.getItem(LS_USER) || 'null')
    const lang = localStorage.getItem(LS_LANG)
    const theme = localStorage.getItem(LS_THEME)
    state.cart = Array.isArray(c) ? c : []
    state.favs = Array.isArray(f) ? f : []
    if (Array.isArray(p)) products = p
    if (s && typeof s === 'object') social = s
    if (lang) state.lang = lang
    if (theme) state.theme = theme
  } catch(e) {}
  try {
    const cs = JSON.parse(localStorage.getItem(LS_COUPONS) || '[]')
    const bn = JSON.parse(localStorage.getItem(LS_BANNER) || 'null')
    const ac = JSON.parse(localStorage.getItem(LS_APPLIED_COUPON) || 'null')
    coupons = Array.isArray(cs) ? cs : []
    if (bn && typeof bn === 'object') banner = { text: bn.text || '', active: !!bn.active, speed: Number(bn.speed || 14) }
    if (ac && typeof ac === 'object') state.appliedCoupon = ac
  } catch(e) {}
  products = products.map(pr => {
    if (!pr.image || /via\.placeholder\.com/i.test(pr.image)) return {...pr, image: 'assets/product.svg'}
    return pr
  })
  state.cart = state.cart.map(ci => {
    if (!ci.image || /via\.placeholder\.com/i.test(ci.image)) return {...ci, image: 'assets/product.svg'}
    return ci
  })
}
function applyTranslations() {
  document.documentElement.lang = state.lang
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr'
  if (searchInput) searchInput.placeholder = t('searchPlaceholder')
  const cats = document.querySelectorAll('.cat-btn')
  cats.forEach(btn => {
    const key = btn.dataset.cat || 'all'
    btn.textContent = t(`cat_${key}`)
  })
  const setText = (id, key) => { const e = el(id); if (e) e.textContent = t(key) }
  setText('heroTitle','heroTitle')
  setText('heroSubtitle','heroSubtitle')
  setText('ctaShopNow','ctaShopNow')
  setText('ctaViewOffers','ctaViewOffers')
  setText('trendTitle','trendTitle')
  setText('bestTitle','bestTitle')
  setText('newTitle','newTitle')
  setText('viewAll1','viewAll')
  setText('viewAll2','viewAll')
  setText('viewAll3','viewAll')
  setText('cartTitle','cartTitle')
  setText('totalLabel','totalLabel')
  setText('checkoutBtn','checkout')
  setText('brandTagline','brandTagline')
  setText('footerQuickLinks','footerQuickLinks')
  setText('linkTrendTxt','linkTrendTxt')
  setText('linkBestTxt','linkBestTxt')
  setText('linkNewTxt','linkNewTxt')
  setText('footTrustTitle','footTrustTitle')
  setText('trustItem1','trustItem1')
  setText('trustItem2','trustItem2')
  setText('trustItem3','trustItem3')
  setText('paymentMethodsLabel','paymentMethods')
  if (themeLabel) themeLabel.textContent = state.theme === 'light' ? t('themeNight') : t('themeDay')
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme)
  if (themeLabel) themeLabel.textContent = state.theme === 'light' ? t('themeNight') : t('themeDay')
  const themeIconUse = document.getElementById('themeIconUse')
  if (themeIconUse) themeIconUse.setAttribute('href', state.theme === 'light' ? '#icon-moon' : '#icon-sun')
}

function saveCart() {
  localStorage.setItem(LS_CART, JSON.stringify(state.cart))
}
function saveFavs() {
  localStorage.setItem(LS_FAVS, JSON.stringify(state.favs))
}
function saveCoupons() {
  localStorage.setItem(LS_COUPONS, JSON.stringify(coupons))
}
function saveBanner() {
  localStorage.setItem(LS_BANNER, JSON.stringify(banner))
}
function saveAppliedCoupon() {
  localStorage.setItem(LS_APPLIED_COUPON, JSON.stringify(state.appliedCoupon))
}
function saveProducts() {
  localStorage.setItem(LS_PRODUCTS, JSON.stringify(products))
}
function saveSocial() {
  localStorage.setItem(LS_SOCIAL, JSON.stringify(social))
}
function saveLang() {
  localStorage.setItem(LS_LANG, state.lang)
}
function saveTheme() {
  localStorage.setItem(LS_THEME, state.theme)
}

function productCard(p) {
  const tagEls = []
  if (p.tags.includes('trend')) tagEls.push(`<span class="tag trend">${t('tagTrend')}</span>`)
  if (p.tags.includes('best')) tagEls.push(`<span class="tag best">${t('tagBest')}</span>`)
  if (p.tags.includes('new')) tagEls.push(`<span class="tag new">${t('tagNew')}</span>`)
  const favActive = state.favs.includes(p.id) ? 'style="border-color:#93c5fd;color:#93c5fd"' : ''
  return `
    <div class="card">
      <img class="card-img" src="${p.image}" alt="${p.title}" onerror="this.onerror=null;this.src='assets/product.svg'">
      <div class="card-body">
        <h3 class="card-title">${p.title}</h3>
        <div class="card-meta">
          <span>${p.brand}</span>
          <span>⭐ ${p.rating}</span>
        </div>
        <div class="tags">${tagEls.join('')}</div>
      </div>
      <div class="card-actions">
        <button class="fav-btn" data-fav="${p.id}" ${favActive}>${t('favorite')}</button>
        <button class="add-btn" data-add="${p.id}">${currency(p.price)}</button>
      </div>
    </div>
  `
}

function renderSection(target, filter) {
  const list = products.filter(filter)
  target.innerHTML = list.map(productCard).join('')
}

function applyFilters(p) {
  const byCat = state.cat === 'all' || p.category === state.cat
  const q = state.q.trim().toLowerCase()
  const byQ = !q || p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
  return byCat && byQ
}

function renderAll() {
  renderSection(trendGrid, p => p.tags.includes('trend') && applyFilters(p))
  renderSection(bestGrid, p => p.tags.includes('best') && applyFilters(p))
  renderSection(newGrid, p => p.tags.includes('new') && applyFilters(p))
  bindCardActions()
}
function renderPromo() {
  if (!promoBar) return
  if (banner && banner.active && banner.text && banner.text.trim()) {
    promoBar.style.display = 'block'
    if (promoText) {
      const raw = (banner.text || '').trim()
      const parts = raw.split('|').map(t => t.trim()).filter(Boolean)
      const base = parts.length ? parts.join(' • ') : raw
      const long = [base, base, base].join('   •   ')
      promoText.textContent = long
      promoText.style.animationDuration = `${Number(banner.speed || 14)}s`
    }
  } else {
    promoBar.style.display = 'none'
  }
}
function bindAdminPromo() {
  if (!savePromoBtn || !pfPromoText) return
  pfPromoText.value = banner.text || ''
  if (pfPromoActive) pfPromoActive.checked = !!banner.active
  if (pfPromoSpeed) pfPromoSpeed.value = Number(banner.speed || 14)
  savePromoBtn.addEventListener('click', () => {
    banner.text = (pfPromoText.value || '').trim()
    banner.active = pfPromoActive ? !!pfPromoActive.checked : !!banner.text
    banner.speed = Number(pfPromoSpeed?.value || banner.speed || 14)
    if (banner.speed < 4) banner.speed = 4
    saveBanner()
    renderPromo()
    alert('تم حفظ إعدادات الشريط')
  })
}
function renderAdminList() {
  if (!adminList) return
  adminList.innerHTML = products.map(p => `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.title}">
      <div>
        <h4 class="cart-item-title">${p.title}</h4>
        <div class="cart-item-meta">${p.brand} • ${p.category} • ${currency(p.price)}</div>
        <div class="qty">
          <button data-edit="${p.id}">تعديل</button>
          <button data-del="${p.id}" style="color:#ef4444;border-color:#ef4444">حذف</button>
        </div>
      </div>
      <div><strong>${p.tags.join(', ')}</strong></div>
    </div>
  `).join('')
  document.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => fillForm(b.dataset.edit)))
  document.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => deleteProduct(b.dataset.del)))
}
function renderSocial() {
  if (whatsappFloat) whatsappFloat.href = `https://wa.me/${social.whatsapp}`
  if (contactEmail) { contactEmail.href = `mailto:${social.email}`; contactEmail.textContent = social.email }
  if (contactPhone) { contactPhone.href = `https://wa.me/${social.whatsapp}`; contactPhone.textContent = `+${social.whatsapp}` }
  if (socialIcons) {
    const items = []
    items.push(`<a href="https://wa.me/${social.whatsapp}" target="_blank" rel="noopener" title="WhatsApp"><svg class="icon"><use href="#icon-whatsapp"></use></svg></a>`)
    items.push(`<a href="mailto:${social.email}" title="Email"><svg class="icon"><use href="#icon-mail"></use></svg></a>`)
    if (social.instagram) items.push(`<a href="${social.instagram}" target="_blank" rel="noopener" title="Instagram"><svg class="icon"><use href="#icon-instagram"></use></svg></a>`)
    if (social.tiktok) items.push(`<a href="${social.tiktok}" target="_blank" rel="noopener" title="TikTok"><svg class="icon"><use href="#icon-tiktok"></use></svg></a>`)
    if (social.snapchat) items.push(`<a href="${social.snapchat}" target="_blank" rel="noopener" title="Snapchat"><svg class="icon"><use href="#icon-snapchat"></use></svg></a>`)
    if (social.twitter) items.push(`<a href="${social.twitter}" target="_blank" rel="noopener" title="Twitter/X"><svg class="icon"><use href="#icon-twitter"></use></svg></a>`)
    if (social.facebook) items.push(`<a href="${social.facebook}" target="_blank" rel="noopener" title="Facebook"><svg class="icon"><use href="#icon-facebook"></use></svg></a>`)
    if (social.youtube) items.push(`<a href="${social.youtube}" target="_blank" rel="noopener" title="YouTube"><svg class="icon"><use href="#icon-youtube"></use></svg></a>`)
    socialIcons.innerHTML = items.join('')
  }
}
function renderCouponList() {
  if (!couponList) return
  const rows = (Array.isArray(coupons) ? coupons : []).map(c => `
    <div class="cart-item">
      <div style="grid-column: span 2">
        <h4 class="cart-item-title">${c.code}</h4>
        <div class="cart-item-meta">${c.type} • ${c.value}</div>
      </div>
      <div class="qty">
        <button data-toggle="${c.code}">${c.active ? 'تعطيل' : 'تفعيل'}</button>
        <button data-delc="${c.code}" style="color:#ef4444;border-color:#ef4444">حذف</button>
      </div>
    </div>
  `).join('')
  couponList.innerHTML = rows
  document.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
    const idx = coupons.findIndex(x => x.code === b.dataset.toggle)
    if (idx >= 0) {
      coupons[idx].active = !coupons[idx].active
      saveCoupons()
      renderCouponList()
    }
  }))
  document.querySelectorAll('[data-delc]').forEach(b => b.addEventListener('click', () => {
    coupons = coupons.filter(x => x.code !== b.dataset.delc)
    saveCoupons()
    renderCouponList()
  }))
}
function bindAdminCoupons() {
  if (!addCouponBtn) return
  addCouponBtn.addEventListener('click', () => {
    const code = (pfCouponCode.value || '').trim().toUpperCase()
    const type = pfCouponType.value === 'fixed' ? 'fixed' : 'percent'
    const value = Number(pfCouponValue.value || 0)
    const active = !!pfCouponActive.checked
    if (!code || value <= 0) return alert('يرجى إدخال كود وقيمة صالحة')
    const exists = coupons.find(x => x.code === code)
    if (exists) return alert('الكود موجود مسبقاً')
    coupons.push({ code, type, value, active })
    saveCoupons()
    renderCouponList()
    pfCouponCode.value = ''
    pfCouponValue.value = ''
    pfCouponActive.checked = true
    alert('تم إضافة الكوبون')
  })
}
function bindCouponUI() {
  if (!applyCouponBtn || !couponInput) return
  const applyFn = () => {
    const code = (couponInput.value || '').trim().toUpperCase()
    const c = Array.isArray(coupons) ? coupons.find(x => (x.code || '').toUpperCase() === code && x.active) : null
    if (!c) {
      if (couponMsg) couponMsg.textContent = 'الكود غير صالح'
      state.appliedCoupon = null
      localStorage.setItem(LS_APPLIED_COUPON, JSON.stringify(state.appliedCoupon))
      renderCart()
      return
    }
    state.appliedCoupon = { code: c.code, type: c.type, value: Number(c.value) || 0 }
    localStorage.setItem(LS_APPLIED_COUPON, JSON.stringify(state.appliedCoupon))
    if (couponMsg) couponMsg.textContent = 'تم تطبيق الكود'
    renderCart()
  }
  applyCouponBtn.addEventListener('click', applyFn)
  couponInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyFn() } })
}

function bindCategories() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(x => x.classList.remove('active'))
      btn.classList.add('active')
      state.cat = btn.dataset.cat
      renderAll()
    })
  })
}

function bindSearch() {
  searchInput.addEventListener('input', e => {
    state.q = e.target.value
    renderAll()
  })
}
function bindLangTheme() {
  if (langSelect) {
    langSelect.value = state.lang
    langSelect.addEventListener('change', () => {
      state.lang = langSelect.value
      saveLang()
      applyTranslations()
      renderAll()
    })
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
      saveTheme()
      applyTheme()
    })
  }
}

function openCart() {
  cartDrawer.classList.add('open')
  overlay.classList.add('show')
}
function closeCartDrawer() {
  cartDrawer.classList.remove('open')
  overlay.classList.remove('show')
}
function openAdmin() {
  if (!(user && user.isAdmin)) return
  adminPanel.classList.add('open')
  overlay.classList.add('show')
  renderAdminList()
  renderCouponList()
  bindAdminPromo()
  bindAdminCoupons()
  fillSocialForm()
}
function closeAdminPanel() {
  adminPanel.classList.remove('open')
  overlay.classList.remove('show')
}

function updateBadges() {
  cartCount.textContent = state.cart.reduce((s, i) => s + i.qty, 0)
  favCount.textContent = state.favs.length
}

function addToCart(id) {
  const p = products.find(x => x.id === id)
  if (!p) return
  const ex = state.cart.find(x => x.id === id)
  if (ex) {
    ex.qty += 1
  } else {
    state.cart.push({id:p.id, title:p.title, price:p.price, image:p.image, qty:1})
  }
  saveCart()
  updateBadges()
  renderCart()
  openCart()
}

function toggleFav(id) {
  const i = state.favs.indexOf(id)
  if (i >= 0) state.favs.splice(i,1)
  else state.favs.push(id)
  saveFavs()
  updateBadges()
  renderAll()
}

function bindCardActions() {
  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add))
  })
  document.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', () => toggleFav(btn.dataset.fav))
  })
}

function renderCart() {
  if (!state.cart.length) {
    cartItemsEl.innerHTML = `<div class="empty">السلة فارغة</div>`
    cartTotalEl.textContent = currency(0)
    return
  }
  const items = state.cart.map(i => `
    <div class="cart-item">
      <img src="${i.image}" alt="${i.title}" onerror="this.onerror=null;this.src='assets/product.svg'">
      <div>
        <h4 class="cart-item-title">${i.title}</h4>
        <div class="cart-item-meta">${currency(i.price)} × ${i.qty}</div>
        <div class="qty">
          <button data-dec="${i.id}">−</button>
          <span>${i.qty}</span>
          <button data-inc="${i.id}">+</button>
          <button data-rem="${i.id}" style="margin-inline-start:8px;color:#ef4444;border-color:#ef4444">حذف</button>
        </div>
      </div>
      <div><strong>${currency(i.price*i.qty)}</strong></div>
    </div>
  `).join('')
  cartItemsEl.innerHTML = items
  const total = state.cart.reduce((s,i)=>s+i.price*i.qty,0)
  let discountAmt = 0
  if (state.appliedCoupon) {
    if (state.appliedCoupon.type === 'percent') {
      discountAmt = total * (Number(state.appliedCoupon.value || 0) / 100)
    } else {
      discountAmt = Number(state.appliedCoupon.value || 0)
    }
    if (discountAmt > total) discountAmt = total
  }
  if (typeof discountRow !== 'undefined' && discountRow) {
    if (discountAmt > 0) {
      discountRow.style.display = ''
      if (typeof discountAmountEl !== 'undefined' && discountAmountEl) discountAmountEl.textContent = currency(discountAmt)
    } else {
      discountRow.style.display = 'none'
    }
  }
  cartTotalEl.textContent = currency(Math.max(0, total - discountAmt))
  document.querySelectorAll('[data-inc]').forEach(b => b.addEventListener('click', () => qtyChange(b.dataset.inc, 1)))
  document.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => qtyChange(b.dataset.dec, -1)))
  document.querySelectorAll('[data-rem]').forEach(b => b.addEventListener('click', () => removeItem(b.dataset.rem)))
}

function qtyChange(id, d) {
  const it = state.cart.find(x => x.id === id)
  if (!it) return
  it.qty += d
  if (it.qty <= 0) state.cart = state.cart.filter(x => x.id !== id)
  saveCart()
  updateBadges()
  renderCart()
}

function removeItem(id) {
  state.cart = state.cart.filter(x => x.id !== id)
  saveCart()
  updateBadges()
  renderCart()
}
function fillForm(id) {
  const p = products.find(x => x.id === id)
  if (!p) return
  pfId.value = p.id
  pfTitle.value = p.title
  pfBrand.value = p.brand
  pfPrice.value = p.price
  pfCategory.value = p.category
  pfImage.value = p.image
  pfTagTrend.checked = p.tags.includes('trend')
  pfTagBest.checked = p.tags.includes('best')
  pfTagNew.checked = p.tags.includes('new')
}
function formToProduct() {
  const id = pfId.value || `p${Date.now()}`
  const title = pfTitle.value.trim()
  const brand = pfBrand.value.trim()
  const price = parseFloat(pfPrice.value)
  const category = pfCategory.value
  const image = pfImage.value.trim() || 'assets/product.svg'
  const tags = []
  if (pfTagTrend.checked) tags.push('trend')
  if (pfTagBest.checked) tags.push('best')
  if (pfTagNew.checked) tags.push('new')
  return {id, title, brand, price, category, image, tags, rating:4.8}
}
function upsertProduct(prod) {
  const idx = products.findIndex(x => x.id === prod.id)
  if (idx >= 0) products[idx] = prod
  else products.push(prod)
  saveProducts()
  renderAll()
  renderAdminList()
  prodForm.reset()
  pfId.value = ''
}
function deleteProduct(id) {
  products = products.filter(x => x.id !== id)
  saveProducts()
  renderAll()
  renderAdminList()
}
function resetDefaults() {
  localStorage.removeItem(LS_PRODUCTS)
  products = [
    {id:'p1', title:'غسول لطيف للوجه', brand:'Bahia', price:39, category:'منظفات', image:'assets/product.svg', tags:['trend'], rating:4.8},
    {id:'p2', title:'تونر موازن للبشرة', brand:'Bahia', price:45, category:'تونر', image:'assets/product.svg', tags:['new'], rating:4.6},
    {id:'p3', title:'سيروم فيتامين سي', brand:'Bahia', price:99, category:'سيروم', image:'assets/product.svg', tags:['trend','best'], rating:4.9},
    {id:'p4', title:'مرطب يومي خفيف', brand:'Bahia', price:79, category:'مرطبات', image:'assets/product.svg', tags:['best'], rating:4.7},
    {id:'p5', title:'واقي شمس SPF50', brand:'Bahia', price:89, category:'واقي شمس', image:'assets/product.svg', tags:['best','trend'], rating:4.8},
    {id:'p6', title:'قناع طين منقي', brand:'Bahia', price:55, category:'أقنعة', image:'assets/product.svg', tags:['new'], rating:4.5},
    {id:'p7', title:'جهاز تنظيف سونيك', brand:'Bahia', price:199, category:'أجهزة', image:'assets/product.svg', tags:['trend'], rating:4.6},
    {id:'p8', title:'سيروم هيالورونيك', brand:'Bahia', price:109, category:'سيروم', image:'assets/product.svg', tags:['new','best'], rating:4.8}
  ]
  saveProducts()
  renderAll()
  renderAdminList()
}
function fillSocialForm() {
  if (!saveSocialBtn) return
  pfWhatsapp.value = social.whatsapp || ''
  pfEmail.value = social.email || ''
  pfInstagram.value = social.instagram || ''
  pfTikTok.value = social.tiktok || ''
  pfSnapchat.value = social.snapchat || ''
  pfTwitter.value = social.twitter || ''
  pfFacebook.value = social.facebook || ''
  pfYouTube.value = social.youtube || ''
}
function updateSocialFromForm() {
  social.whatsapp = pfWhatsapp.value.trim() || social.whatsapp
  social.email = pfEmail.value.trim() || social.email
  social.instagram = pfInstagram.value.trim()
  social.tiktok = pfTikTok.value.trim()
  social.snapchat = pfSnapchat.value.trim()
  social.twitter = pfTwitter.value.trim()
  social.facebook = pfFacebook.value.trim()
  social.youtube = pfYouTube.value.trim()
  saveSocial()
  renderSocial()
}

function init() {
  loadState()
  applyTheme()
  updateBadges()
  renderAll()
  renderCart()
  renderSocial()
  renderPromo()
  applyTranslations()
  bindCategories()
  bindSearch()
  bindLangTheme()
  bindCouponUI()
  bindAdminCoupons()
  cartBtn.addEventListener('click', openCart)
  if (adminBtn) adminBtn.addEventListener('click', openAdmin)
  favBtn.addEventListener('click', () => location.hash = '#fav')
  closeCart.addEventListener('click', closeCartDrawer)
  closeAdmin.addEventListener('click', closeAdminPanel)
  overlay.addEventListener('click', closeCartDrawer)
  overlay.addEventListener('click', closeAdminPanel)
  checkoutBtn.addEventListener('click', () => alert('قريباً: صفحة الدفع'))
  if (prodForm) prodForm.addEventListener('submit', e => { e.preventDefault(); upsertProduct(formToProduct()) })
  if (resetDefaultsBtn) resetDefaultsBtn.addEventListener('click', resetDefaults)
  if (saveSocialBtn) saveSocialBtn.addEventListener('click', updateSocialFromForm)
  const openAdminFlag = localStorage.getItem(LS_OPEN_ADMIN)
  if (openAdminFlag === '1') {
    localStorage.removeItem(LS_OPEN_ADMIN)
    openAdmin()
  }
}

document.addEventListener('DOMContentLoaded', init)
