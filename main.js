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
