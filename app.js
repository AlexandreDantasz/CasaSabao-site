/**
 * Casa do Sabão Artesanal (CSA) — Aplicação Principal (Vanilla ES6+)
 * ------------------------------------------------------------------
 * 1. Motor de <canvas> scroll-scrubbing para ./FirstVideo/ (156 frames)
 * 2. Renderização modular das categorias e cards de produtos
 * 3. Modal de produto com carrossel, zoom e seletor de quantidade
 * 4. Carrinho persistente (localStorage) + gerador de link WhatsApp
 */

(() => {
  'use strict';

  // =========================================================================
  // CONFIGURAÇÃO DO SCROLL-SCRUBBING (Edite aqui se alterar o nº de frames)
  // =========================================================================
  const HERO_VIDEO_CONFIG = {
    framesDir: './FirstVideo',
    framePrefix: 'frame_',
    frameExt: '.webp',
    totalFrames: 156,
    padLength: 4
  };

  const STORAGE_KEY = 'csa_cart_v1';
  const NAME_STORAGE_KEY = 'csa_customer_name_v1';

  // Fallback usando a logo oficial da CSA caso alguma imagem falhe
  const FALLBACK_IMG = './assets/logo-csa.png';

  // =========================================================================
  // UTILITÁRIOS E ÍNDICE DE PRODUTOS
  // =========================================================================
  const productMap = new Map();

  function indexProducts() {
    if (window.CSA_HERO_PERFUME) {
      productMap.set(window.CSA_HERO_PERFUME.id, window.CSA_HERO_PERFUME);
    }
    (window.CSA_CATEGORIES || []).forEach((cat) => {
      (cat.products || []).forEach((prod) => {
        productMap.set(prod.id, prod);
      });
    });
  }

  function formatBRL(value) {
    return Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  function padFrame(num, len) {
    return String(num).padStart(len, '0');
  }

  function showToast(message) {
    const toast = document.getElementById('toast-feedback');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;
    msgEl.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }

  // =========================================================================
  // 1. MOTOR DE CANVAS SCROLL-SCRUBBING (FirstVideo/)
  // =========================================================================
  function initHeroScrollScrubbing() {
    const container = document.getElementById('perfume-scroll-container');
    const canvas = document.getElementById('perfume-hero-canvas');
    const splash = document.getElementById('csa-splash-loader');
    const splashBar = document.getElementById('splash-loader-bar');
    const splashPct = document.getElementById('splash-loader-pct');
    const header = document.getElementById('main-header');
    const climaxCard = document.getElementById('hero-climax-card');
    const climaxLeft = document.getElementById('climax-left');
    const climaxRight = document.getElementById('climax-right');

    if (!container || !canvas) return;
    const stickyEl = canvas.parentElement;

    const ctx = canvas.getContext('2d', { alpha: false });
    const total = HERO_VIDEO_CONFIG.totalFrames;
    const frames = new Array(total).fill(null);
    let loadedCount = 0;
    let currentFrameIndex = 0;
    let targetFrameIndex = 0;
    let rafPending = false;
    // Quadro realmente pintado no canvas e sentido do scroll (1 = descendo, -1 = subindo)
    let drawnIndex = -1;
    let direction = 1;

    function getFrameUrl(indexZeroBased) {
      const num = padFrame(indexZeroBased + 1, HERO_VIDEO_CONFIG.padLength);
      return `${HERO_VIDEO_CONFIG.framesDir}/${HERO_VIDEO_CONFIG.framePrefix}${num}${HERO_VIDEO_CONFIG.frameExt}`;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        // Redimensionar limpa o canvas: repinta o quadro que já estava na tela
        drawFrame(currentFrameIndex, true);
      }
    }

    // Desenha mantendo object-fit: cover no canvas
    function drawCoverImage(img) {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function isFrameReady(i) {
      const f = frames[i];
      return !!(f && f.complete && f.naturalWidth > 0);
    }

    // Se o quadro exato ainda não carregou, usa o pronto mais próximo ATRÁS no sentido
    // do scroll. Antes buscava também à frente: o celular mostrava um quadro adiantado
    // e, quando o quadro certo terminava de baixar, a imagem voltava para trás.
    function pickFrameIndex(idx) {
      if (isFrameReady(idx)) return idx;
      for (let i = idx - direction; i >= 0 && i < total; i -= direction) {
        if (isFrameReady(i)) return i;
      }
      for (let i = idx + direction; i >= 0 && i < total; i += direction) {
        if (isFrameReady(i)) return i;
      }
      return -1;
    }

    function drawFrame(idx, force = false) {
      if (force && drawnIndex >= 0 && isFrameReady(drawnIndex)) {
        drawCoverImage(frames[drawnIndex]);
        return;
      }
      const pick = pickFrameIndex(idx);
      if (pick < 0) return;
      if (!force && drawnIndex >= 0) {
        if (pick === drawnIndex) return;
        // Nunca recua contra o sentido do scroll (só corrige se o quadro na tela
        // estiver adiantado em relação ao alvo, caso de carregamento inicial)
        const goesBack = (pick - drawnIndex) * direction < 0;
        const drawnIsAhead = (drawnIndex - idx) * direction > 0;
        if (goesBack && !drawnIsAhead) return;
      }
      drawCoverImage(frames[pick]);
      drawnIndex = pick;
    }

    function updateScrollUI(progress) {
      const atEnd = progress >= 0.76;
      const rect = container.getBoundingClientRect();
      const pastHero = rect.bottom <= 88;

      // Header invisível até o fim do vídeo chegar; branco sobre o vídeo e escuro sobre o catálogo claro
      if (header) {
        header.classList.toggle('opacity-0', !atEnd);
        header.classList.toggle('-translate-y-4', !atEnd);
        header.classList.toggle('pointer-events-none', !atEnd);
        header.classList.toggle('opacity-100', atEnd);
        header.classList.toggle('translate-y-0', atEnd);
        header.classList.toggle('pointer-events-auto', atEnd);
        header.classList.toggle('header-on-light', pastHero);
      }

      // Coreografia progressiva do Clímax (0.74 -> 0.90) sincronizada ao scroll
      if (climaxCard) {
        const tLeft = Math.min(1, Math.max(0, (progress - 0.74) / 0.14));
        const tRight = Math.min(1, Math.max(0, (progress - 0.78) / 0.14));
        const containerOpacity = Math.min(1, Math.max(0, (progress - 0.73) / 0.06));

        climaxCard.style.opacity = containerOpacity.toFixed(3);
        climaxCard.classList.toggle('pointer-events-none', containerOpacity < 0.2);

        if (climaxLeft) {
          climaxLeft.style.opacity = tLeft.toFixed(3);
          climaxLeft.style.marginTop = `${Math.round((1 - tLeft) * 18)}px`;
        }
        if (climaxRight) {
          climaxRight.style.opacity = tRight.toFixed(3);
          climaxRight.style.marginTop = `${Math.round((1 - tRight) * 24)}px`;
        }
      }
    }

    // Medidas do hero congeladas em px. No mobile a barra do navegador aparece/some
    // durante o scroll e, conforme o navegador, muda innerHeight e até vh/lvh: se o
    // progresso usasse essas medidas ao vivo, o quadro saltava para trás sem o dedo
    // voltar. Só recalcula quando a LARGURA muda (rotação / desktop redimensionado).
    let frozenWidth = 0;
    let scrollable = 0;

    function freezeHeroMetrics() {
      const width = window.innerWidth;
      if (width === frozenWidth && scrollable > 0) return;
      frozenWidth = width;
      container.style.height = '';
      stickyEl.style.height = '';
      const stickyHeight = Math.round(stickyEl.getBoundingClientRect().height);
      const containerHeight = Math.round(container.getBoundingClientRect().height);
      stickyEl.style.height = `${stickyHeight}px`;
      container.style.height = `${containerHeight}px`;
      scrollable = containerHeight - stickyHeight;
    }

    function computeScrollProgress() {
      const rect = container.getBoundingClientRect();
      if (scrollable <= 0) return 0;
      const scrolled = -rect.top;
      return Math.min(1, Math.max(0, scrolled / scrollable));
    }

    function renderLoop() {
      rafPending = false;
      const progress = computeScrollProgress();
      targetFrameIndex = Math.min(total - 1, Math.max(0, Math.round(progress * (total - 1))));

      if (targetFrameIndex !== currentFrameIndex) {
        direction = targetFrameIndex > currentFrameIndex ? 1 : -1;
        currentFrameIndex = targetFrameIndex;
        drawFrame(currentFrameIndex);
      }
      updateScrollUI(progress);
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(renderLoop);
      }
    }

    function dismissSplash() {
      if (!splash || splash.dataset.dismissed === '1') return;
      splash.dataset.dismissed = '1';
      splash.classList.add('opacity-0', 'pointer-events-none');
      document.body.style.overflow = '';
      setTimeout(() => {
        splash.classList.add('hidden');
      }, 700);
    }

    // Pré-carregamento com splash: monta os quadros antes de liberar a experiência
    function updateLoaderUI() {
      const pct = Math.min(100, Math.round((loadedCount / total) * 100));
      if (splashBar) splashBar.style.width = `${pct}%`;
      if (splashPct) splashPct.textContent = `${pct}%`;
      if (pct >= 100) {
        setTimeout(dismissSplash, 250);
      }
    }

    if (splash) {
      document.body.style.overflow = 'hidden';
      // Segurança: libera após 8s mesmo em conexões lentas
      setTimeout(dismissSplash, 8000);
    }

    function loadSingleFrame(idx) {
      return new Promise((resolve) => {
        if (frames[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          frames[idx] = img;
          loadedCount++;
          updateLoaderUI();
          // Quadro novo pode estar mais perto do alvo; drawFrame só avança no sentido do scroll
          drawFrame(currentFrameIndex);
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          updateLoaderUI();
          resolve();
        };
        img.src = getFrameUrl(idx);
      });
    }

    async function preloadFrames() {
      // Prioridade 1: primeiro e último frame
      await Promise.all([loadSingleFrame(0), loadSingleFrame(total - 1)]);
      drawFrame(currentFrameIndex);

      // Prioridade 2: keyframes espaçados para scrubbing imediato
      const keyIndices = [];
      const restIndices = [];
      for (let i = 1; i < total - 1; i++) {
        if (i % 6 === 0) keyIndices.push(i);
        else restIndices.push(i);
      }

      const batchLoad = async (indices, batchSize = 8) => {
        for (let i = 0; i < indices.length; i += batchSize) {
          const slice = indices.slice(i, i + batchSize);
          await Promise.all(slice.map((idx) => loadSingleFrame(idx)));
        }
      };

      await batchLoad(keyIndices, 6);
      await batchLoad(restIndices, 10);
    }

    window.addEventListener(
      'resize',
      () => {
        freezeHeroMetrics();
        resizeCanvas();
        onScroll();
      },
      { passive: true }
    );
    window.addEventListener('scroll', onScroll, { passive: true });

    freezeHeroMetrics();
    resizeCanvas();
    updateScrollUI(computeScrollProgress());
    preloadFrames();
  }

  // =========================================================================
  // 2. RENDERIZAÇÃO DO CATÁLOGO E SEÇÕES REUTILIZÁVEIS
  // =========================================================================
  function createProductCardHTML(product) {
    const primaryImg = (product.images && product.images[0]) || FALLBACK_IMG;
    return `
      <article class="reveal-up group bg-white rounded-2xl border border-forest/10 overflow-hidden shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col">
        <button
          type="button"
          data-open-modal="${product.id}"
          class="relative aspect-[4/4] w-full overflow-hidden bg-cream text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          aria-label="Ver detalhes de ${product.name}"
        >
          <img
            src="${primaryImg}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm border border-forest/10 font-script text-base font-bold text-forest shadow-sm">
            ${product.ref}
          </span>
          <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-forest/80 text-cream text-[11px] font-medium">
            ${product.volume}
          </span>
        </button>

        <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <button
              type="button"
              data-open-modal="${product.id}"
              class="text-left w-full group/title focus:outline-none"
            >
              <h3 class="font-serif text-lg sm:text-xl font-semibold text-forest leading-snug group-hover/title:text-gold transition-colors line-clamp-2">
                ${product.name}
              </h3>
            </button>
            <p class="text-xs sm:text-sm text-charcoal/70 mt-1 line-clamp-2">
              ${product.shortDesc}
            </p>
          </div>

          <div class="pt-1 space-y-2.5">
            <div class="flex items-baseline justify-between">
              <span class="font-serif text-xl sm:text-2xl font-bold text-forest">
                ${formatBRL(product.price)}
              </span>
              <button
                type="button"
                data-open-modal="${product.id}"
                class="text-xs font-semibold text-gold hover:text-forest underline underline-offset-4 py-1"
              >
                Detalhes
              </button>
            </div>

            <!-- Botão Estilo Amazon (Lei de Fitts >= 48px) -->
            <button
              type="button"
              data-add-cart="${product.id}"
              class="w-full min-h-[48px] px-3 rounded-xl bg-forest hover:bg-forest-light text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              <span>Adicionar ao Carrinho</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderPerfumeGrid() {
    const grid = document.getElementById('grid-perfumes');
    const perfumeCat = (window.CSA_CATEGORIES || []).find((c) => c.id === 'perfumes');
    if (!grid || !perfumeCat) return;
    grid.innerHTML = perfumeCat.products.map(createProductCardHTML).join('');
  }

  function renderDynamicCategories() {
    const root = document.getElementById('dynamic-categories-root');
    if (!root) return;

    const otherCats = (window.CSA_CATEGORIES || []).filter((c) => c.id !== 'perfumes');

    root.innerHTML = otherCats
      .map((cat, index) => {
        const hero = cat.heroConfig || {};
        const featured = productMap.get(hero.featuredProductId) || cat.products[0];
        const isEven = index % 2 === 0;

        return `
          <section id="${cat.id}" class="py-14 sm:py-20 ${isEven ? 'bg-white border-y border-forest/10' : 'bg-cream'}">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <!-- Componente Reutilizável de Destaque Visual (pronto para futuros framesDir) -->
              <div
                class="rounded-3xl overflow-hidden border border-forest/15 shadow-soft bg-cream grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12 sm:mb-16"
                data-hero-ready="${hero.framesDir ? 'frames' : 'static'}"
              >
                <div class="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-forest/5 overflow-hidden">
                  <img
                    data-parallax-img
                    src="${hero.image || (featured && featured.images[0]) || FALLBACK_IMG}"
                    alt="${cat.title}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
                    class="w-full h-full object-cover scale-110 will-change-transform"
                  />
                  <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest/90 text-gold-bright text-xs font-semibold uppercase tracking-wider">
                    ${hero.badge || cat.eyebrow}
                  </span>
                </div>

                <div class="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-white">
                  <div>
                    <span class="text-xs uppercase tracking-[0.22em] text-gold font-bold">${cat.eyebrow}</span>
                    <h2 class="font-serif text-3xl sm:text-4xl font-semibold text-forest mt-1.5 leading-tight">
                      ${hero.headline || cat.title}
                    </h2>
                    <p class="text-sm sm:text-base text-charcoal/75 mt-3 leading-relaxed">
                      ${hero.description || cat.subtitle}
                    </p>
                  </div>

                  ${
                    featured
                      ? `
                    <div class="rounded-2xl bg-cream/80 border border-forest/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span class="text-[11px] uppercase tracking-wider text-gold font-bold">Destaque do Setor • ${featured.ref}</span>
                        <p class="font-serif text-xl font-semibold text-forest">${featured.name}</p>
                        <p class="text-sm font-bold text-forest mt-0.5">${formatBRL(featured.price)} <span class="font-normal text-charcoal/60">(${featured.volume})</span></p>
                      </div>
                      <button
                        type="button"
                        data-add-cart="${featured.id}"
                        class="min-h-[48px] px-5 rounded-xl bg-forest hover:bg-forest-light text-white text-sm font-semibold shrink-0 transition-all active:scale-[0.98]"
                      >
                        Adicionar ao Carrinho
                      </button>
                    </div>
                  `
                      : ''
                  }
                </div>
              </div>

              <!-- Cabeçalho do Grid da Categoria -->
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span class="text-xs uppercase tracking-[0.2em] text-gold font-bold">${cat.eyebrow}</span>
                  <h3 class="font-serif text-2xl sm:text-4xl font-semibold text-forest mt-1">${cat.title}</h3>
                  <p class="text-sm text-charcoal/70 mt-1 max-w-2xl">${cat.subtitle}</p>
                </div>
                <a
                  href="${cat.ctaTarget}"
                  class="min-h-[48px] px-5 rounded-full border border-forest/20 hover:bg-forest hover:text-white text-forest text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto transition-colors shrink-0"
                >
                  ${cat.ctaLabel}
                </a>
              </div>

              <!-- Grid de Produtos -->
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
                ${cat.products.map(createProductCardHTML).join('')}
              </div>
            </div>
          </section>
        `;
      })
      .join('');
  }

  // =========================================================================
  // 3. MODAL DE DETALHES (GALERIA/CARROSSEL + ZOOM + QUANTIDADE)
  // =========================================================================
  const modalState = {
    product: null,
    imageIndex: 0,
    quantity: 1,
    zoomed: false
  };

  function openProductModal(productId) {
    const product = productMap.get(productId);
    if (!product) return;

    modalState.product = product;
    modalState.imageIndex = 0;
    modalState.quantity = 1;
    modalState.zoomed = false;

    const modal = document.getElementById('product-modal');
    const titleEl = document.getElementById('modal-product-title');
    const refEl = document.getElementById('modal-product-ref');
    const volEl = document.getElementById('modal-product-volume');
    const priceEl = document.getElementById('modal-product-price');
    const descEl = document.getElementById('modal-product-desc');
    const extraEl = document.getElementById('modal-extra-info');
    const occEl = document.getElementById('modal-product-occasions');
    const qtyEl = document.getElementById('modal-qty-val');

    titleEl.textContent = product.name;
    refEl.textContent = product.ref;
    volEl.textContent = product.volume;
    priceEl.textContent = formatBRL(product.price);
    descEl.textContent = product.description || product.shortDesc;
    qtyEl.textContent = '1';
    occEl.innerHTML = product.occasions
      ? `<strong>Indicação de uso:</strong> ${product.occasions}`
      : '';

    if (product.pyramid && product.pyramid.length) {
      extraEl.innerHTML = `
        <p class="text-xs font-bold uppercase tracking-wider text-forest mb-2">Pirâmide Olfativa</p>
        <div class="space-y-2">
          ${product.pyramid
            .map(
              (p) => `
              <div class="rounded-xl bg-cream/80 border border-forest/10 px-3 py-2">
                <span class="text-[10px] uppercase tracking-widest font-bold text-gold">${p.stage}:</span>
                <span class="text-xs font-semibold text-forest"> ${p.notes}</span>
                <p class="text-[11px] text-charcoal/70">${p.detail}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    } else if (product.specs && product.specs.length) {
      extraEl.innerHTML = `
        <p class="text-xs font-bold uppercase tracking-wider text-forest mb-2">Diferenciais Artesanais</p>
        <div class="flex flex-wrap gap-2">
          ${product.specs
            .map(
              (s) =>
                `<span class="px-3 py-1 rounded-full bg-cream border border-forest/15 text-xs font-medium text-forest">${s}</span>`
            )
            .join('')}
        </div>
      `;
    } else {
      extraEl.innerHTML = '';
    }

    renderModalCarousel();

    const panel = document.getElementById('product-modal-panel');
    modal.classList.remove('hidden');
    modal.classList.add('flex', 'opacity-0');
    if (panel) {
      panel.style.transform = 'scale(0.95) translateY(12px)';
      panel.style.opacity = '0';
    }
    requestAnimationFrame(() => {
      modal.classList.remove('opacity-0');
      modal.classList.add('opacity-100');
      if (panel) {
        panel.style.transform = 'scale(1) translateY(0)';
        panel.style.opacity = '1';
      }
    });
    document.body.style.overflow = 'hidden';
  }

  function renderModalCarousel() {
    const product = modalState.product;
    if (!product) return;
    const images = product.images && product.images.length ? product.images : [FALLBACK_IMG];
    const mainImg = document.getElementById('modal-main-image');
    const thumbsWrap = document.getElementById('modal-thumbs');
    const prevBtn = document.getElementById('modal-prev-img');
    const nextBtn = document.getElementById('modal-next-img');
    const zoomLabel = document.getElementById('modal-zoom-label');

    mainImg.style.opacity = '0.55';
    mainImg.src = images[modalState.imageIndex] || FALLBACK_IMG;
    mainImg.onload = () => {
      mainImg.style.opacity = '1';
    };
    mainImg.alt = `${product.name} - foto ${modalState.imageIndex + 1}`;
    mainImg.onerror = () => {
      mainImg.onerror = null;
      mainImg.src = FALLBACK_IMG;
      mainImg.style.opacity = '1';
    };

    if (modalState.zoomed) {
      mainImg.classList.add('modal-image-zoomed');
      mainImg.classList.remove('modal-image-normal');
      zoomLabel.textContent = 'Reduzir';
    } else {
      mainImg.classList.remove('modal-image-zoomed');
      mainImg.classList.add('modal-image-normal');
      zoomLabel.textContent = 'Ampliar';
    }

    const hasMultiple = images.length > 1;
    prevBtn.classList.toggle('hidden', !hasMultiple);
    prevBtn.classList.toggle('flex', hasMultiple);
    nextBtn.classList.toggle('hidden', !hasMultiple);
    nextBtn.classList.toggle('flex', hasMultiple);

    thumbsWrap.innerHTML = hasMultiple
      ? images
          .map(
            (src, idx) => `
          <button
            type="button"
            data-modal-thumb="${idx}"
            class="w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
              idx === modalState.imageIndex ? 'border-forest scale-105' : 'border-transparent opacity-70 hover:opacity-100'
            }"
            aria-label="Selecionar foto ${idx + 1}"
          >
            <img src="${src}" alt="" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
          </button>
        `
          )
          .join('')
      : '';
  }

  function closeProductModal() {
    const modal = document.getElementById('product-modal');
    const panel = document.getElementById('product-modal-panel');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('opacity-0');
    if (panel) {
      panel.style.transform = 'scale(0.96) translateY(8px)';
      panel.style.opacity = '0';
    }
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex', 'opacity-0', 'opacity-100');
      document.body.style.overflow = '';
    }, 240);
  }

  function initModalEvents() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const mainImg = document.getElementById('modal-main-image');
    const zoomBtn = document.getElementById('modal-zoom-btn');
    const prevBtn = document.getElementById('modal-prev-img');
    const nextBtn = document.getElementById('modal-next-img');
    const thumbsWrap = document.getElementById('modal-thumbs');
    const decBtn = document.getElementById('modal-qty-dec');
    const incBtn = document.getElementById('modal-qty-inc');
    const qtyVal = document.getElementById('modal-qty-val');
    const addBtn = document.getElementById('modal-add-btn');

    const toggleZoom = () => {
      modalState.zoomed = !modalState.zoomed;
      renderModalCarousel();
    };

    closeBtn?.addEventListener('click', closeProductModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });

    mainImg?.addEventListener('click', toggleZoom);
    zoomBtn?.addEventListener('click', toggleZoom);

    prevBtn?.addEventListener('click', () => {
      const len = (modalState.product?.images || []).length;
      if (len < 2) return;
      modalState.imageIndex = (modalState.imageIndex - 1 + len) % len;
      modalState.zoomed = false;
      renderModalCarousel();
    });

    nextBtn?.addEventListener('click', () => {
      const len = (modalState.product?.images || []).length;
      if (len < 2) return;
      modalState.imageIndex = (modalState.imageIndex + 1) % len;
      modalState.zoomed = false;
      renderModalCarousel();
    });

    thumbsWrap?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-modal-thumb]');
      if (!btn) return;
      modalState.imageIndex = Number(btn.getAttribute('data-modal-thumb'));
      modalState.zoomed = false;
      renderModalCarousel();
    });

    decBtn?.addEventListener('click', () => {
      if (modalState.quantity > 1) {
        modalState.quantity--;
        qtyVal.textContent = String(modalState.quantity);
      }
    });

    incBtn?.addEventListener('click', () => {
      modalState.quantity++;
      qtyVal.textContent = String(modalState.quantity);
    });

    addBtn?.addEventListener('click', () => {
      if (!modalState.product) return;
      addToCart(modalState.product.id, modalState.quantity, addBtn);
      closeProductModal();
      openCartDrawer();
    });
  }

  // =========================================================================
  // 4. CARRINHO (localStorage) + CHECKOUT WHATSAPP
  // =========================================================================
  let cart = [];

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        cart = parsed.filter((item) => item && item.id && item.qty > 0 && productMap.has(item.id));
      }
    } catch {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignora erro de quota/modo privado
    }
  }

  function addToCart(productId, qty = 1, buttonEl = null) {
    const product = productMap.get(productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }

    saveCart();
    renderCart();
    showToast(`${product.name} (${qty}x) adicionado ao orçamento`);

    // Pulso elástico nos badges do carrinho
    ['header-cart-badge', 'mobile-cart-badge'].forEach((badgeId) => {
      const badge = document.getElementById(badgeId);
      if (!badge) return;
      badge.classList.remove('badge-pop');
      void badge.offsetWidth;
      badge.classList.add('badge-pop');
    });

    // Feedback imediato no botão ("Adicionado ✓")
    if (buttonEl) {
      const originalHTML = buttonEl.dataset.originalHtml || buttonEl.innerHTML;
      buttonEl.dataset.originalHtml = originalHTML;
      buttonEl.innerHTML = '<span>Adicionado ✓</span>';
      buttonEl.classList.add('bg-gold', 'text-forest');
      buttonEl.classList.remove('bg-forest', 'text-white');

      clearTimeout(buttonEl._feedbackTimer);
      buttonEl._feedbackTimer = setTimeout(() => {
        buttonEl.innerHTML = originalHTML;
        buttonEl.classList.remove('bg-gold', 'text-forest');
        buttonEl.classList.add('bg-forest', 'text-white');
      }, 1300);
    }
  }

  function updateCartQty(productId, delta) {
    const idx = cart.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();
  }

  function getCartTotals() {
    let totalItems = 0;
    let subtotal = 0;
    cart.forEach((item) => {
      const prod = productMap.get(item.id);
      if (!prod) return;
      totalItems += item.qty;
      subtotal += prod.price * item.qty;
    });
    return { totalItems, subtotal };
  }

  function renderCart() {
    const { totalItems, subtotal } = getCartTotals();

    const headerBadge = document.getElementById('header-cart-badge');
    const mobileBadge = document.getElementById('mobile-cart-badge');
    const mobileSubtotal = document.getElementById('mobile-cart-subtotal');
    const subtotalEl = document.getElementById('cart-subtotal-value');
    const container = document.getElementById('cart-items-container');
    const whatsappBtn = document.getElementById('cart-whatsapp-btn');

    if (headerBadge) headerBadge.textContent = String(totalItems);
    if (mobileBadge) mobileBadge.textContent = String(totalItems);
    if (mobileSubtotal) mobileSubtotal.textContent = formatBRL(subtotal);
    if (subtotalEl) subtotalEl.textContent = formatBRL(subtotal);
    if (whatsappBtn) whatsappBtn.disabled = cart.length === 0;

    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
          <div class="w-16 h-16 rounded-full bg-white border border-forest/15 flex items-center justify-center text-gold mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
          </div>
          <p class="font-serif text-xl font-semibold text-forest">Seu orçamento está vazio</p>
          <p class="text-sm text-charcoal/70 mt-1 max-w-xs">
            Explore nossas fragrâncias, sabonetes e linhas de limpeza e adicione os itens desejados.
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = cart
      .map((item) => {
        const prod = productMap.get(item.id);
        if (!prod) return '';
        const img = (prod.images && prod.images[0]) || FALLBACK_IMG;
        const lineTotal = prod.price * item.qty;

        return `
          <div class="bg-white rounded-2xl p-3 border border-forest/10 flex gap-3 shadow-sm">
            <img
              src="${img}"
              alt="${prod.name}"
              onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
              class="w-20 h-20 rounded-xl object-cover bg-cream shrink-0"
            />
            <div class="flex-1 min-w-0 flex flex-col justify-between">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <span class="font-script text-sm font-bold text-gold">${prod.ref} • ${prod.volume}</span>
                  <h4 class="font-serif text-base font-semibold text-forest leading-tight truncate">${prod.name}</h4>
                  <p class="text-xs text-charcoal/70 mt-0.5">${formatBRL(prod.price)} un.</p>
                </div>
                <button
                  type="button"
                  data-cart-remove="${prod.id}"
                  class="w-10 h-10 -mr-1 -mt-1 rounded-lg hover:bg-cream text-charcoal/50 hover:text-red-700 flex items-center justify-center shrink-0 transition-colors"
                  aria-label="Remover ${prod.name}"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              </div>

              <div class="flex items-center justify-between mt-2">
                <!-- Controles >= 48px para toque confortável (Lei de Fitts) -->
                <div class="inline-flex items-center rounded-xl border border-forest/15 bg-cream/60">
                  <button
                    type="button"
                    data-cart-dec="${prod.id}"
                    class="w-12 h-12 rounded-l-xl hover:bg-white text-forest font-bold text-base flex items-center justify-center"
                    aria-label="Diminuir quantidade de ${prod.name}"
                  >−</button>
                  <span class="w-8 text-center text-sm font-bold text-forest">${item.qty}</span>
                  <button
                    type="button"
                    data-cart-inc="${prod.id}"
                    class="w-12 h-12 rounded-r-xl hover:bg-white text-forest font-bold text-base flex items-center justify-center"
                    aria-label="Aumentar quantidade de ${prod.name}"
                  >+</button>
                </div>
                <span class="text-sm font-bold text-forest">${formatBRL(lineTotal)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openCartDrawer() {
    const backdrop = document.getElementById('cart-drawer-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer) return;
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      drawer.classList.remove('translate-x-full');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById('cart-drawer-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (!backdrop || !drawer) return;
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
      backdrop.classList.add('hidden');
    }, 280);
    document.body.style.overflow = '';
  }

  function buildWhatsAppUrl() {
    if (cart.length === 0) return null;
    const customerName = (document.getElementById('cart-customer-name')?.value || '').trim();
    const { subtotal } = getCartTotals();

    const lines = [
      'Olá, Casa do Sabão Artesanal (CSA)!',
      customerName ? `Meu nome é *${customerName}* e gostaria de solicitar um orçamento:` : 'Gostaria de solicitar um orçamento dos seguintes itens:',
      ''
    ];

    cart.forEach((item, idx) => {
      const prod = productMap.get(item.id);
      if (!prod) return;
      lines.push(
        `${idx + 1}. *${prod.name}* (${prod.ref} | ${prod.volume}) — ${item.qty}x ${formatBRL(prod.price)} = ${formatBRL(prod.price * item.qty)}`
      );
    });

    lines.push('');
    lines.push(`*Total estimado:* ${formatBRL(subtotal)}`);
    lines.push('Aguardo retorno com disponibilidade e frete. Obrigado(a)!');

    const text = encodeURIComponent(lines.join('\n'));
    const phone = window.CSA_WHATSAPP_NUMBER || '559681365181';
    return `https://wa.me/${phone}?text=${text}`;
  }

  function initCartEvents() {
    const headerCartBtn = document.getElementById('header-cart-btn');
    const mobileCartBtn = document.getElementById('mobile-floating-cart-btn');
    const closeBtn = document.getElementById('cart-close-btn');
    const backdrop = document.getElementById('cart-drawer-backdrop');
    const itemsContainer = document.getElementById('cart-items-container');
    const whatsappBtn = document.getElementById('cart-whatsapp-btn');
    const nameInput = document.getElementById('cart-customer-name');

    if (nameInput) {
      try {
        nameInput.value = localStorage.getItem(NAME_STORAGE_KEY) || '';
        nameInput.addEventListener('input', () => {
          localStorage.setItem(NAME_STORAGE_KEY, nameInput.value);
        });
      } catch {
        // Ignora erro de storage
      }
    }

    headerCartBtn?.addEventListener('click', openCartDrawer);
    mobileCartBtn?.addEventListener('click', openCartDrawer);
    closeBtn?.addEventListener('click', closeCartDrawer);
    backdrop?.addEventListener('click', closeCartDrawer);

    itemsContainer?.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQty(inc.getAttribute('data-cart-inc'), 1);

      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQty(dec.getAttribute('data-cart-dec'), -1);

      const rem = e.target.closest('[data-cart-remove]');
      if (rem) return removeCartItem(rem.getAttribute('data-cart-remove'));
    });

    whatsappBtn?.addEventListener('click', () => {
      const url = buildWhatsAppUrl();
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  }

  // =========================================================================
  // 5. DELEGAÇÃO GLOBAL DE CLIQUES, TECLA ESC E SCROLL SPY DE NAVEGAÇÃO
  // =========================================================================
  function initGlobalInteractions() {
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        const id = addBtn.getAttribute('data-add-cart');
        addToCart(id, 1, addBtn);
        return;
      }

      const modalBtn = e.target.closest('[data-open-modal]');
      if (modalBtn) {
        const id = modalBtn.getAttribute('data-open-modal');
        openProductModal(id);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCartDrawer();
      }
    });

    // Destaca categoria ativa na barra de navegação
    const sections = ['perfumes', 'sabao', 'limpeza', 'automotiva']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            document.querySelectorAll('[data-nav-cat]').forEach((link) => {
              const active = link.getAttribute('data-nav-cat') === id;
              link.classList.toggle('nav-active', active);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  // =========================================================================
  // 6. SCROLL REVEAL (STAGGER) & PARALLAX SUTIL NOS BANNERS
  // =========================================================================
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal-up');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = `${(idx % 4) * 70}ms`;
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initParallaxBanners() {
    const imgs = Array.from(document.querySelectorAll('[data-parallax-img]'));
    if (!imgs.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const vh = window.innerHeight;
      imgs.forEach((img) => {
        const rect = img.parentElement.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (vh - rect.top) / (vh + rect.height);
        const shift = (progress - 0.5) * 28;
        img.style.transform = `scale(1.1) translateY(${shift.toFixed(1)}px)`;
      });
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // =========================================================================
  // INICIALIZAÇÃO
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    indexProducts();
    renderPerfumeGrid();
    renderDynamicCategories();
    loadCart();
    renderCart();
    initModalEvents();
    initCartEvents();
    initGlobalInteractions();
    initHeroScrollScrubbing();
    initScrollReveal();
    initParallaxBanners();
  });
})();
