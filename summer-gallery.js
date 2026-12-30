(() => {
  const cards = document.querySelectorAll('article[data-summer]');
  if (!cards.length) return;

  const labels = {
    en: ['Previous photo', 'Next photo', 'Enlarge photo', 'Close', 'Please quote'],
    es: ['Foto anterior', 'Foto siguiente', 'Ampliar foto', 'Cerrar', 'Solicito presupuesto para'],
    it: ['Foto precedente', 'Foto successiva', 'Ingrandisci foto', 'Chiudi', 'Vorrei un preventivo per'],
    zh: ['上一张', '下一张', '放大图片', '关闭', '请报价']
  };
  const words = () => labels[document.documentElement.lang] || labels.en;
  const style = document.createElement('style');
  style.textContent = `
    article[data-summer] { min-width: 0 }
    article[data-summer] .pd-main { object-fit: contain; cursor: zoom-in }
    article[data-summer] .pd-main:focus-visible { outline: 3px solid var(--primary); outline-offset: -4px }
    article[data-summer] .pd-badge { pointer-events: none }
    article[data-summer] .pd-thumbs {
      display: grid; grid-template-columns: repeat(auto-fill,minmax(52px,1fr));
      gap: 6px; max-height: 142px; overflow: auto; padding: 10px; overscroll-behavior: contain
    }
    article[data-summer] .pd-thumb { width: 100%; height: 58px }
    article[data-summer] .pd-thumb img { object-fit: contain }
    .summer-controls {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding: 4px 10px; color: var(--primary); line-height: 1.4; text-align: center
    }
    .summer-controls output { font-size: 13px; font-weight: 600; overflow-wrap: anywhere }
    .summer-controls button, .summer-close {
      min-width: 44px; height: 44px; border: 1px solid #dbe5ee; border-radius: 50%;
      background: white; color: #164e96; font: 26px/1 Arial,sans-serif; cursor: pointer
    }
    .summer-controls button:hover, .summer-close:hover { background: #eaf3fc }
    dialog.summer-view {
      padding: 0; border: none; border-radius: 14px; margin: auto; background: #f5f8fc;
      width: min(94vw,1050px); max-width: 96vw; max-height: 96vh; max-height: 96dvh
    }
    .summer-view::backdrop { background: rgb(8 15 25 / 82%) }
    .summer-view img { display: block; object-fit: contain; width: 100%; height: 80vh; height: min(80dvh,calc(96dvh - 56px)) }
    .summer-close { position: absolute; top: 8px; right: 8px }
    body:has(dialog.summer-view[open]) { overflow: hidden }
  `;
  document.head.append(style);

  function controls(move) {
    const bar = document.createElement('div');
    bar.className = 'summer-controls';
    bar.innerHTML = '<button type="button">‹</button><output></output><button type="button">›</button>';
    bar.firstElementChild.onclick = () => move(-1);
    bar.lastElementChild.onclick = () => move(1);
    return bar;
  }
  function updateBar(bar, caption) {
    bar.firstElementChild.setAttribute('aria-label', words()[0]);
    bar.lastElementChild.setAttribute('aria-label', words()[1]);
    bar.querySelector('output').textContent = caption;
  }

  let active;
  const dialog = document.createElement('dialog');
  dialog.className = 'summer-view';
  dialog.innerHTML = '<button type="button" class="summer-close">×</button><img alt="">';
  const close = dialog.querySelector('button');
  const large = dialog.querySelector('img');
  const nav = controls(step => active.move(step));
  dialog.append(nav);
  document.body.append(dialog);
  close.onclick = () => dialog.close();
  dialog.addEventListener('close', () => { active = null; });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      active.move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  const refresh = [];
  for (const card of cards) {
    const main = card.querySelector('.pd-main');
    const strip = card.querySelector('.pd-thumbs');
    const thumbs = [...card.querySelectorAll('.pd-thumbs .pd-thumb[data-src]')];
    if (!main || !strip || !thumbs.length) continue;
    const sku = card.querySelector('.pd-sku');
    const base = sku?.textContent.trim() || '';
    const wa = card.querySelector('.pd-actions a[href*="wa.me/"]');
    let index = Math.max(0, thumbs.findIndex(t => t.classList.contains('active')));
    // Reuse the thumbnail click handler in main.js for both navigation bars.
    const move = step => thumbs[(index + step + thumbs.length) % thumbs.length].click();
    const bar = controls(move);
    strip.before(bar);
    main.tabIndex = 0;
    main.setAttribute('role', 'button');
    main.setAttribute('aria-haspopup', 'dialog');
    function render() {
      const thumb = thumbs[index];
      const code = thumb.dataset.code || base;
      const title = card.querySelector('h3')?.textContent || '';
      const caption = `${code} · ${index + 1} / ${thumbs.length}`;
      main.alt = thumb.querySelector('img')?.alt || `${title} ${code}`;
      main.setAttribute('aria-label', `${words()[2]} · ${title} · ${code}`);
      if (sku) sku.textContent = code;
      if (wa) {
        const url = new URL(wa.href);
        url.searchParams.set('text', words()[4] + ' ' + code);
        wa.href = url.href;
      }
      updateBar(bar, caption);
      if (active?.main === main) {
        large.src = thumb.dataset.src;
        large.alt = main.alt;
        dialog.setAttribute('aria-label', title || code);
        close.setAttribute('aria-label', words()[3]);
        updateBar(nav, caption);
      }
    }
    thumbs.forEach((thumb, i) => {
      thumb.setAttribute('aria-pressed', String(i === index));
      thumb.addEventListener('click', () => {
        thumbs[index].setAttribute('aria-pressed', 'false');
        index = i;
        thumb.setAttribute('aria-pressed', 'true');
        const bounds = strip.getBoundingClientRect();
        const item = thumb.getBoundingClientRect();
        if (item.top < bounds.top) strip.scrollTop += item.top - bounds.top;
        if (item.bottom > bounds.bottom) strip.scrollTop += item.bottom - bounds.bottom;
        render();
      });
    });
    main.addEventListener('click', () => {
      active = { main, move };
      render();
      dialog.showModal();
    });
    main.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        main.click();
      }
    });
    render();
    refresh.push(render);
  }
  new MutationObserver(() => refresh.forEach(render => render()))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
