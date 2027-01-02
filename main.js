(function () {
  const SUPPORTED_LANGS = ['en', 'es', 'it', 'zh'];
  const LANG_LABELS = { en: 'English', es: 'Español', it: 'Italiano', zh: '中文' };
  const LANG_FLAGS = { en: '🇺🇸', es: '🇪🇸', it: '🇮🇹', zh: '🇨🇳' };

  function detectInitialLanguage() {
    const saved = localStorage.getItem('sharingunic_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
    const browserLangs = navigator.languages || [navigator.language || 'en'];
    for (const raw of browserLangs) {
      const code = raw.toLowerCase().split('-')[0];
      if (SUPPORTED_LANGS.includes(code)) {
        return code;
      }
    }
    return 'en';
  }

  function applyLanguage(lang) {
    const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
    const dict = TRANSLATIONS[targetLang] || TRANSLATIONS.en;

    document.documentElement.lang = targetLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    const labelEl = document.getElementById('currentLangLabel');
    const flagEl = document.getElementById('currentLangFlag');
    if (labelEl) labelEl.textContent = LANG_LABELS[targetLang];
    if (flagEl) flagEl.textContent = LANG_FLAGS[targetLang];

    localStorage.setItem('sharingunic_lang', targetLang);
  }

  applyLanguage(detectInitialLanguage());

  // Header scroll state (transparent over hero -> crisp white on scroll)
  const header = document.getElementById('header');
  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // RZ-Sourcing Style Animated Hero Carousel
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot-btn');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const heroSlider = document.querySelector('.hero-slider');
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(index) {
    if (!slides.length) return;
    const nextIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === nextIndex);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === nextIndex);
    });
    currentSlide = nextIndex;
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5500);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAutoSlide();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAutoSlide();
    });
  }
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-slide'));
      goToSlide(idx);
      startAutoSlide();
    });
  });
  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', stopAutoSlide);
    heroSlider.addEventListener('mouseleave', startAutoSlide);
  }
  startAutoSlide();

  // Language switcher dropdown
  const langSwitcher = document.getElementById('langSwitcher');
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  if (langBtn && langSwitcher) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langSwitcher.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', () => {
      langSwitcher.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  }

  if (langDropdown) {
    langDropdown.querySelectorAll('button[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
        langSwitcher.classList.remove('open');
      });
    });
  }

  // Mobile navigation toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // Quote Form Handler (opens WhatsApp option + mailto fallback)
  const quoteForm = document.getElementById('quoteForm');
  const formSuccess = document.getElementById('formSuccess');
  const waDirectLink = document.getElementById('waDirectLink');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const country = document.getElementById('country').value.trim();
      const category = document.getElementById('category').value;
      const details = document.getElementById('details').value.trim();

      const msg = [
        `Hi Sharingunic, I would like a free sourcing quote:`,
        `Name: ${name}`,
        `Contact: ${email}`,
        `Country: ${country}`,
        `Category: ${category}`,
        `Details: ${details}`
      ].join('\n');

      const waUrl = `https://wa.me/8618257088051?text=${encodeURIComponent(msg)}`;
      if (waDirectLink) waDirectLink.href = waUrl;
      if (formSuccess) formSuccess.hidden = false;

      const subject = encodeURIComponent(`Sourcing Quote Request - ${category} (${country})`);
      const body = encodeURIComponent(msg);
      window.location.href = `mailto:info@sharingunic.com?subject=${subject}&body=${body}`;
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

// Product gallery thumbnails
document.querySelectorAll('.product-card').forEach((card) => {
  const main = card.querySelector('.pd-main');
  card.querySelectorAll('.pd-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      main.src = btn.dataset.src;
      card.querySelectorAll('.pd-thumb').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

// Products dropdown mobile toggle + Catalog page category filtering
(function () {
  const dropdown = document.querySelector('.nav-dropdown');
  const trigger = dropdown && dropdown.querySelector('.nav-dropdown-trigger');
  if (dropdown && trigger) {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        dropdown.classList.toggle('open');
        trigger.setAttribute('aria-expanded', dropdown.classList.contains('open'));
      }
    });
  }

  // Keep header always-scrolled on products.html
  const header = document.getElementById('header');
  if (header && header.classList.contains('always-scrolled')) {
    header.classList.add('scrolled');
    window.addEventListener('scroll', () => header.classList.add('scrolled'));
  }

  // Catalog filter bar + real-time search + Load More pagination on products.html
  const filterBar = document.querySelector('.catalog-filter-bar');
  const grid = document.getElementById('catalogGrid');
  if (filterBar && grid) {
    const pills = filterBar.querySelectorAll('.filter-pill');
    const cards = Array.from(grid.querySelectorAll('.product-card'));
    const searchInput = document.getElementById('catalogSearch');
    const resultCount = document.getElementById('catalogResultCount');
    const emptyEl = document.getElementById('catalogEmpty');
    const loadMoreWrap = document.getElementById('loadMoreWrap');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const PAGE_SIZE = 24;

    let currentCat = new URLSearchParams(window.location.search).get('cat') || 'all';
    let currentQuery = '';
    let visibleLimit = PAGE_SIZE;
    // A product linked from the catalogue may be beyond the first page.
    const linkedCard = document.getElementById(window.location.hash.slice(1));
    if (linkedCard && cards.includes(linkedCard)) {
      const position = cards.filter(c => currentCat === 'all' || c.dataset.category === currentCat).indexOf(linkedCard);
      if (position >= PAGE_SIZE) visibleLimit = (Math.floor(position / PAGE_SIZE) + 1) * PAGE_SIZE;
    }

    function renderCatalog() {
      const q = currentQuery.trim().toLowerCase();
      pills.forEach((p) => p.classList.toggle('active', p.dataset.filter === currentCat));

      const matched = cards.filter((c) => {
        const catOk = currentCat === 'all' || c.dataset.category === currentCat;
        if (!catOk) return false;
        if (!q) return true;
        return c.textContent.toLowerCase().includes(q);
      });

      const showSet = new Set(matched.slice(0, visibleLimit));
      cards.forEach((c) => c.classList.toggle('is-hidden', !showSet.has(c)));

      if (resultCount) {
        resultCount.textContent = matched.length > 0
          ? `${Math.min(visibleLimit, matched.length)} / ${matched.length}`
          : '0';
      }
      if (emptyEl) emptyEl.classList.toggle('is-hidden', matched.length > 0);
      if (loadMoreWrap) loadMoreWrap.classList.toggle('is-hidden', matched.length <= visibleLimit);
    }

    pills.forEach((p) => {
      p.addEventListener('click', () => {
        currentCat = p.dataset.filter;
        visibleLimit = PAGE_SIZE;
        renderCatalog();
        const url = new URL(window.location.href);
        if (linkedCard && cards.includes(linkedCard)) url.hash = '';
        if (currentCat === 'all') url.searchParams.delete('cat');
        else url.searchParams.set('cat', currentCat);
        window.history.replaceState({}, '', url);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        currentQuery = searchInput.value;
        visibleLimit = PAGE_SIZE;
        renderCatalog();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        visibleLimit += PAGE_SIZE;
        renderCatalog();
      });
    }

    renderCatalog();
  }
})();
