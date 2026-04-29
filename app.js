const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const lerp = (start, end, amount) => start + (end - start) * amount;
const localAssetByDriveId = {
  '1Z6FPfrMYjCDSewnOLo2ptVtWfCxTuSxo': './assets/01_tipo_bag_closed.png',
  '13RCRHtM2VbtNN8V9SnQ9KUr32ouXHilu': './assets/02_tipo_bag_half_open.png',
  '1RzPqPNTGh38T5i1HSHdPI1hF2-fHtg39': './assets/03_tipo_bag_fully_open.png',
  '1KW4MGE51YR-4S3gM4b8RtIpoyJMJhAM4': './assets/04_tipo_bag_exploded_open_burst.png',
  '1HwD5Zaq-uMtaaea9qxgAdoB4MBQwm_gm': './assets/05_yellow_square_cracker_piece.png',
  '12ObGfvBAfgfbR1Bntd39LpQz5KIllY1n': './assets/10_pork_floss_topping_cluster.png',
  '17myzAOB9ctRDMi3oxVf0KY_MYEplhqgP': './assets/11_carrot_whole.png',
  '15IQvr61o2V7IZi6TeU06Ar82DO9afZ7H': './assets/13_corn_cob.png',
  '144qTM1um0F5TPHFDN-cqen7RZA3yC44s': './assets/14_corn_kernels.png',
  '1_JEIJj1mlwVSawOxyJ9AB9Zt9Z641v1b': './assets/15_tomato_half.png',
  '1ZYSdwviQj3Z635zyt-P1yP0RLGoQCO7X': './assets/16_spinach_leaf.png',
  '1YoNzmQMOBoSlhMjYPXhjG2vRqfCVwbEF': './assets/17_broccoli_floret.png',
  '1Sn4KElPNtRicRDZR2bwLpuX_TzCK9IGB': './assets/18_beetroot_whole.png',
  '1c6ZEqsFhc3UztG2CSpvF6HxXzpmaNkuA': './assets/18_beetroot_whole.png',
  '1_UWnkG_tLpXgGD30XE5ZPzufgo1Eh23Q': './assets/20_pumpkin_slice.png',
  '1VtkBlaqg3Ap0JA-MHLU1AHbcELfZgGcc': './assets/micro_crumbs_layer_a.png',
  '1k5bWalbDmGRXFNAANJWVYzmjzoe9PaAc': './assets/green_floating_specks.png',
  '1JTIsayGOrAjPpImyxIAcEA84EmUgbbZE': './assets/concept_01.png',
  '1sVNb-ZXjPGmf0NluHKh-7fnLrnMm8wAX': './assets/concept_02.png',
  '1kvQ8NifjK54Pj80XxAW-SdGmyz0Lrwg6': './assets/hero_product_burst.png',
  '1JKI0yk8XsZGo7nNW2BS7bXqdb-p_JUcQ': './assets/hero_product_burst.png',
  '1Ca2epSRTX9Qr9R34YqX0IrPBnNEQWIOs': './assets/hero_product_burst.png',
  '1op-Ku8ZdOLXzPCQEhPhS3i7D_Ifdrieh': './assets/hero_product_burst.png',
  '1DGMb9J813jUNKyjQeibZevVD2fGAu0ZH': './assets/concept_01.png'
};
const localAsset = (id) => localAssetByDriveId[id] || null;
const drive = (id, size = 1400) => localAsset(id) || './assets/hero_product_burst.png';
const assetSrc = (asset, size = 1400) => /^(https?:|assets\/|\.\/|\/)/.test(asset) ? asset : drive(asset, size);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const lowPowerDevice = (navigator.deviceMemory && navigator.deviceMemory <= 4) || window.innerWidth <= 760;
const enhancedMotion = !reducedMotion && finePointer && !lowPowerDevice;

const assets = {
  packClosed: '1Z6FPfrMYjCDSewnOLo2ptVtWfCxTuSxo',
  packHalf: '13RCRHtM2VbtNN8V9SnQ9KUr32ouXHilu',
  packOpen: '1RzPqPNTGh38T5i1HSHdPI1hF2-fHtg39',
  packBurst: '1KW4MGE51YR-4S3gM4b8RtIpoyJMJhAM4',
  conceptYellow: '1JTIsayGOrAjPpImyxIAcEA84EmUgbbZE',
  conceptFamily: '1sVNb-ZXjPGmf0NluHKh-7fnLrnMm8wAX'
};

const ingredients = [
  {
    id: 'corn', name: 'Corn', asset: './assets/generated/corn_cob_transparent.png', size: 176,
    desktop: { x: -430, y: -190 }, mobile: { x: -132, y: -164 }, band: { x: -360, y: -82, size: 184 }, rot: -10, float: '4.7s',
    factTitle: 'Natural cereal sweetness',
    healthyFact: 'Corn gives a familiar grain note and a naturally sweet cue, helping the snack feel less artificial.',
    productRole: 'Adds warmth and mass appeal to the cracker taste profile.',
    colorCue: 'golden grain'
  },
  {
    id: 'tomato', name: 'Tomato', asset: '1_JEIJj1mlwVSawOxyJ9AB9Zt9Z641v1b', size: 160,
    desktop: { x: 430, y: -180 }, mobile: { x: 132, y: -154 }, band: { x: -245, y: 136, size: 170 }, rot: 10, float: '5.4s',
    factTitle: 'Bright freshness cue',
    healthyFact: 'Tomato adds a light tangy association and a red color cue that makes the snack feel more vibrant.',
    productRole: 'Supports the fresh, colorful vegetable story.',
    colorCue: 'bright red'
  },
  {
    id: 'spinach', name: 'Spinach', asset: '1ZYSdwviQj3Z635zyt-P1yP0RLGoQCO7X', size: 150,
    desktop: { x: -460, y: 70 }, mobile: { x: -150, y: 0 }, band: { x: -86, y: -118, size: 164 }, rot: -7, float: '3.8s',
    factTitle: 'Green perception',
    healthyFact: 'Spinach creates a strong green visual signal, helping the product feel lighter and more vegetable-led.',
    productRole: 'Builds the healthy-snacking perception without making the product feel clinical.',
    colorCue: 'leaf green'
  },
  {
    id: 'broccoli', name: 'Broccoli', asset: '1YoNzmQMOBoSlhMjYPXhjG2vRqfCVwbEF', size: 166,
    desktop: { x: 460, y: 80 }, mobile: { x: 150, y: 6 }, band: { x: 82, y: 132, size: 174 }, rot: 8, float: '4.4s',
    factTitle: 'Vegetable credibility',
    healthyFact: 'Broccoli is strongly associated with everyday healthy eating, making the ingredient story easier to understand.',
    productRole: 'Strengthens the product truth around real vegetables.',
    colorCue: 'vegetable green'
  },
  {
    id: 'beetroot', name: 'Beetroot', asset: '1Sn4KElPNtRicRDZR2bwLpuX_TzCK9IGB', size: 158,
    desktop: { x: -350, y: 300 }, mobile: { x: -126, y: 142 }, band: { x: 238, y: -92, size: 170 }, rot: 13, float: '4.2s',
    factTitle: 'Natural color character',
    healthyFact: 'Beetroot brings a vivid natural color association and makes the cracker mix feel more diverse.',
    productRole: 'Adds visual distinction and reinforces the multi-vegetable proposition.',
    colorCue: 'purple red'
  },
  {
    id: 'pumpkin', name: 'Pumpkin', asset: '1_UWnkG_tLpXgGD30XE5ZPzufgo1Eh23Q', size: 172,
    desktop: { x: 365, y: 300 }, mobile: { x: 128, y: 142 }, band: { x: 356, y: 116, size: 178 }, rot: -12, float: '5.6s',
    factTitle: 'Warm wholesome note',
    healthyFact: 'Pumpkin gives a mellow, comforting vegetable cue associated with natural sweetness and fullness.',
    productRole: 'Balances the savory profile with a warmer healthy cue.',
    colorCue: 'orange warmth'
  },
  {
    id: 'pork-floss', name: 'Pork Floss', asset: '12ObGfvBAfgfbR1Bntd39LpQz5KIllY1n', size: 156,
    desktop: { x: 20, y: -340 }, mobile: { x: 0, y: -220 }, band: { x: 112, y: -245, size: 174 }, rot: 4, float: '4.7s',
    factTitle: 'Savory Vietnamese appeal',
    healthyFact: 'Pork floss adds familiar savory depth, making the healthy cue feel more enjoyable and less restrictive.',
    productRole: 'Connects the product to local taste habits and stronger appetite appeal.',
    colorCue: 'golden savory'
  },
  {
    id: 'cracker', name: 'Cracker', asset: '1HwD5Zaq-uMtaaea9qxgAdoB4MBQwm_gm', size: 146,
    desktop: { x: -20, y: 340 }, mobile: { x: 0, y: 212 }, band: { x: -56, y: 254, size: 156 }, rot: 16, float: '3.6s',
    factTitle: 'Crunch experience',
    healthyFact: 'The cracker format turns ingredient cues into a crispy, snackable experience.',
    productRole: 'Makes the product proposition sensory: visible, audible, and easy to crave.',
    colorCue: 'crispy yellow'
  }
]

const galleryItems = [
  { title: 'Pack Opening Sequence', caption: 'Closed to burst state used in the scroll animation.', id: assets.packBurst, fit: 'contain', pos: 'center center', h: 330 },
  { title: 'Fresh Crunch Landing', caption: 'Hero mood reference with pack and ingredient burst.', id: '1kvQ8NifjK54Pj80XxAW-SdGmyz0Lrwg6', fit: 'contain', pos: 'center center', h: 330 },
  { title: 'Ingredient Explosion', caption: 'Product appetite visual with vegetable cues.', id: '1JTIsayGOrAjPpImyxIAcEA84EmUgbbZE', fit: 'cover', pos: '62% center', h: 430 },
  { title: 'Natural Goodness', caption: 'Ingredient-led proof and appetite appeal.', id: '1JKI0yk8XsZGo7nNW2BS7bXqdb-p_JUcQ', fit: 'cover', pos: '52% center', h: 300 },
  { title: 'Fresh Veggie Snack', caption: 'Product storytelling layout reference.', id: '1Ca2epSRTX9Qr9R34YqX0IrPBnNEQWIOs', fit: 'contain', pos: 'center center', h: 320 },
  { title: 'Vibrant Snack Motion', caption: 'Colorful asset direction for social-first communication.', id: '1op-Ku8ZdOLXzPCQEhPhS3i7D_Ifdrieh', fit: 'cover', pos: 'center center', h: 300 },
  { title: 'Campaign Design', caption: 'Case mood with green, yellow and ingredient energy.', id: '1DGMb9J813jUNKyjQeibZevVD2fGAu0ZH', fit: 'contain', pos: 'center center', h: 310 }
];

function hydrateDriveImages() {
  document.querySelectorAll('[data-drive-id]').forEach((node) => {
    const size = node.dataset.size || (node.classList.contains('main-pack') ? 1600 : 1200);
    node.src = drive(node.dataset.driveId, size);
  });
  document.querySelectorAll('.focal-img[data-pos]').forEach((img) => {
    img.style.setProperty('--object-position', img.dataset.pos);
    img.style.setProperty('--fit', img.dataset.fit || 'cover');
  });
}

function initCursor() {
  if (!enhancedMotion) return;
  const orb = document.querySelector('.cursor-orb');
  const floating = [...document.querySelectorAll('[data-depth]')];
  let raf = 0;
  let lastX = 0;
  let lastY = 0;
  function renderCursor() {
    raf = 0;
    const x = lastX;
    const y = lastY;
    if (orb) orb.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    floating.forEach((node) => {
      const depth = Number(node.dataset.depth || 1);
      const moveX = ((x - cx) / cx) * depth * 5;
      const moveY = ((y - cy) / cy) * depth * 5;
      node.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
    });
  }
  window.addEventListener('pointermove', (event) => {
    lastX = event.clientX;
    lastY = event.clientY;
    if (!raf) raf = requestAnimationFrame(renderCursor);
  }, { passive: true });
}

function initReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('[data-reveal]').forEach((node, index) => {
    node.style.transitionDelay = `${Math.min(index * 22, 180)}ms`;
    revealObserver.observe(node);
  });
}

function initHeader() {
  const header = document.querySelector('.site-header');
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  let raf = 0;
  function updateHeader() {
    raf = 0;
    header?.classList.toggle('is-scrolled', window.scrollY > 20);
    let current = null;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 180) current = section;
      else break;
    }
    if (current) {
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`));
    }
  }
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(updateHeader); }, { passive: true });
  updateHeader();
}

function initTilt() {
  if (!enhancedMotion) return;
  document.querySelectorAll('.js-tilt').forEach((card) => {
    let raf = 0;
    let lastEvent = null;
    function renderTilt() {
      raf = 0;
      if (!lastEvent) return;
      const rect = card.getBoundingClientRect();
      const x = lastEvent.clientX - rect.left;
      const y = lastEvent.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -4;
      const ry = ((x / rect.width) - 0.5) * 4;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
    card.addEventListener('pointermove', (event) => {
      lastEvent = event;
      if (!raf) raf = requestAnimationFrame(renderTilt);
    }, { passive: true });
    card.addEventListener('pointerleave', () => { card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'; });
  });
}

function createNaturalIngredient(item, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.dataset.ingredient = item.id;
  button.setAttribute('aria-label', `${item.name}: ${item.factTitle}`);
  button.innerHTML = `<img src="${assetSrc(item.asset, 900)}" alt="" /><span class="ingredient-label">${item.name}</span>`;
  return button;
}

function setIngredientFactContent(container, item) {
  container.innerHTML = `
    <div class="fact-card">
      <span class="fact-kicker">${item.colorCue}</span>
      <strong>${item.name} · ${item.factTitle}</strong>
      <p><b>Healthy cue:</b> ${item.healthyFact}</p>
      <p><b>Product role:</b> ${item.productRole}</p>
    </div>`;
}


function getIngredientById(id) {
  return ingredients.find((ingredient) => ingredient.id === id);
}

function getIngredientTooltip() {
  const tooltip = document.getElementById('ingredient-tooltip');
  if (tooltip && tooltip.parentElement !== document.body) {
    document.body.appendChild(tooltip);
  }
  return {
    tooltip,
    close: document.getElementById('tooltip-close'),
    name: document.getElementById('tooltip-name'),
    title: document.getElementById('tooltip-title'),
    healthy: document.getElementById('tooltip-healthy'),
    role: document.getElementById('tooltip-role')
  };
}

function ensureCursorHint() {
  let hint = document.getElementById('cursor-hint');
  if (!hint) {
    hint = document.createElement('div');
    hint.id = 'cursor-hint';
    hint.className = 'cursor-hint';
    document.body.appendChild(hint);
  }
  return hint;
}

function positionIngredientTooltip(targetElement) {
  const { tooltip } = getIngredientTooltip();
  if (!tooltip || !targetElement) return;
  const rect = targetElement.getBoundingClientRect();
  const gap = 18;
  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const tooltipW = tooltip.offsetWidth || Math.min(320, viewportW - 32);
  const tooltipH = tooltip.offsetHeight || 190;

  let left = rect.left + rect.width + gap;
  let side = 'right';
  if (rect.left + rect.width / 2 > viewportW / 2) {
    left = rect.left - tooltipW - gap;
    side = 'left';
  }
  left = Math.min(Math.max(16, left), viewportW - tooltipW - 16);

  let top = rect.top + rect.height / 2 - tooltipH / 2;
  top = Math.min(Math.max(16, top), viewportH - tooltipH - 16);

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
  tooltip.dataset.side = side;
}

function showIngredientTooltip(ingredientId, targetElement, mode = 'hover', theme = 'cream') {
  const item = getIngredientById(ingredientId);
  const parts = getIngredientTooltip();
  if (!item || !parts.tooltip || !targetElement) return;

  parts.tooltip.classList.remove('theme-dark', 'theme-cream', 'is-pinned');
  parts.tooltip.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-cream');
  parts.tooltip.classList.toggle('is-pinned', mode === 'pinned');
  parts.name.textContent = item.name;
  parts.title.textContent = item.factTitle;
  parts.healthy.innerHTML = `<b>Healthy cue:</b> ${item.healthyFact}`;
  parts.role.innerHTML = `<b>Product role:</b> ${item.productRole}`;
  positionIngredientTooltip(targetElement);
  parts.tooltip.classList.add('is-visible');
}

function hideIngredientTooltip(force = false) {
  const { tooltip } = getIngredientTooltip();
  if (!tooltip) return;
  if (!force && tooltip.dataset.pinned === 'true') return;
  tooltip.classList.remove('is-visible', 'is-pinned');
  tooltip.dataset.pinned = 'false';
}

function clearIngredientState(buttons, container, force = false) {
  const locked = buttons.some((node) => node.dataset.locked === 'true');
  if (locked && !force) return;
  buttons.forEach((node) => {
    node.dataset.locked = 'false';
    node.classList.remove('is-active', 'is-dimmed', 'is-pinned');
    node.style.setProperty('--mag-x', '0px');
    node.style.setProperty('--mag-y', '0px');
  });
  container?.classList.remove('has-active');
  hideIngredientTooltip(true);
}

function attachIngredientInteractions(buttons, options = {}) {
  const {
    container,
    theme = 'cream',
    enabled = () => true,
    microcopy = true
  } = options;
  const hint = microcopy && enhancedMotion ? ensureCursorHint() : null;
  let pinnedButton = null;

  buttons.forEach((button) => {
    const id = button.dataset.ingredient;
    const item = getIngredientById(id);
    if (!item) return;

    const activate = (mode = 'hover') => {
      if (!enabled()) return;
      container?.classList.add('has-active');
      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.classList.toggle('is-dimmed', !active);
        if (!active && mode === 'pinned') {
          other.dataset.locked = 'false';
          other.classList.remove('is-pinned');
        }
      });
      if (mode === 'pinned') {
        pinnedButton = button;
        button.dataset.locked = 'true';
        button.classList.add('is-pinned');
        const { tooltip } = getIngredientTooltip();
        if (tooltip) tooltip.dataset.pinned = 'true';
      }
      showIngredientTooltip(id, button, mode, theme);
    };

    const maybeDeactivate = () => {
      if (pinnedButton) return;
      buttons.forEach((other) => other.classList.remove('is-active', 'is-dimmed'));
      container?.classList.remove('has-active');
      hideIngredientTooltip(true);
      if (hint) hint.classList.remove('is-visible');
    };

    button.addEventListener('mouseenter', () => activate('hover'));
    button.addEventListener('focus', () => activate('hover'));
    button.addEventListener('mouseleave', maybeDeactivate);
    button.addEventListener('blur', maybeDeactivate);

    button.addEventListener('pointermove', (event) => {
      if (!enabled() || !enhancedMotion) return;
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const moveX = Math.max(-9, Math.min(9, dx * 0.055));
      const moveY = Math.max(-9, Math.min(9, dy * 0.055));
      button.style.setProperty('--mag-x', `${moveX.toFixed(2)}px`);
      button.style.setProperty('--mag-y', `${moveY.toFixed(2)}px`);
      if (hint) {
        hint.textContent = `Explore ${item.name}`;
        hint.style.left = `${event.clientX + 16}px`;
        hint.style.top = `${event.clientY + 16}px`;
        hint.classList.add('is-visible');
      }
      if (button.classList.contains('is-active')) positionIngredientTooltip(button);
    });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--mag-x', '0px');
      button.style.setProperty('--mag-y', '0px');
      if (hint && !pinnedButton) hint.classList.remove('is-visible');
    });

    button.addEventListener('click', (event) => {
      event.stopPropagation();
      if (!enabled()) return;
      if (pinnedButton === button) {
        pinnedButton = null;
        button.dataset.locked = 'false';
        button.classList.remove('is-pinned');
        maybeDeactivate();
        return;
      }
      pinnedButton = button;
      activate('pinned');
    });

    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  });

  const outsideHandler = (event) => {
    const { tooltip } = getIngredientTooltip();
    if (buttons.some((node) => node.contains(event.target)) || tooltip?.contains(event.target)) return;
    pinnedButton = null;
    clearIngredientState(buttons, container, true);
  };
  document.addEventListener('click', outsideHandler);

  const { close } = getIngredientTooltip();
  close?.addEventListener('click', (event) => {
    event.stopPropagation();
    pinnedButton = null;
    clearIngredientState(buttons, container, true);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      pinnedButton = null;
      clearIngredientState(buttons, container, true);
    }
  });
}

function initIngredientBand() {
  const track = document.getElementById('ingredient-track');
  const fact = document.getElementById('band-fact');
  if (!track) return;
  if (fact) fact.setAttribute('hidden', 'hidden');
  const buttons = [];
  ingredients.forEach((item, index) => {
    const button = createNaturalIngredient(item, 'natural-ingredient');
    const isMobile = window.innerWidth <= 760;
    const pos = isMobile
      ? { x: ((index % 2) ? 118 : -118), y: -280 + Math.floor(index / 2) * 168, size: Math.min(item.band.size, 124) }
      : item.band;
    button.style.setProperty('--x', `${pos.x}px`);
    button.style.setProperty('--y', `${pos.y}px`);
    button.style.setProperty('--size', `${pos.size}px`);
    button.style.setProperty('--float-speed', item.float);
    button.style.setProperty('--mag-x', '0px');
    button.style.setProperty('--mag-y', '0px');
    buttons.push(button);
    track.appendChild(button);
  });
  attachIngredientInteractions(buttons, {
    container: track,
    theme: 'dark',
    enabled: () => true,
    microcopy: true
  });
}

function initCrunchBurstAnimation() {
  const section = document.getElementById('crunch-journey');
  const canvas = document.getElementById('crunch-canvas');
  const packStack = document.querySelector('.pack-stack');
  const layers = [...document.querySelectorAll('.pack-layer')];
  const orbit = document.getElementById('ingredient-orbit');
  if (!section || !canvas || !orbit || !packStack) return;

  const buttons = [];
  ingredients.forEach((item) => {
    const button = createNaturalIngredient(item, 'burst-ingredient');
    button.style.setProperty('--size', `${item.size}px`);
    button.style.setProperty('--rot', `${item.rot}deg`);
    button.style.setProperty('--float-speed', item.float);
    button.style.setProperty('--mag-x', '0px');
    button.style.setProperty('--mag-y', '0px');
    buttons.push(button);
    orbit.appendChild(button);
  });

  attachIngredientInteractions(buttons, {
    container: orbit,
    theme: 'cream',
    enabled: () => canvas.classList.contains('interaction-enabled'),
    microcopy: true
  });

  if (enhancedMotion) {
    let canvasPointerRaf = 0;
    let pointerEvent = null;
    const renderCanvasPointer = () => {
      canvasPointerRaf = 0;
      if (!pointerEvent) return;
      const event = pointerEvent;
      const rect = canvas.getBoundingClientRect();
      const dx = ((event.clientX - rect.left) / rect.width) - 0.5;
      const dy = ((event.clientY - rect.top) / rect.height) - 0.5;
      canvas.style.setProperty('--pack-px', `${(dx * 7).toFixed(2)}px`);
      canvas.style.setProperty('--pack-py', `${(dy * 6).toFixed(2)}px`);
      canvas.style.setProperty('--orbit-px', `${(-dx * 4).toFixed(2)}px`);
      canvas.style.setProperty('--orbit-py', `${(-dy * 3).toFixed(2)}px`);
    };
    canvas.addEventListener('pointermove', (event) => {
      pointerEvent = event;
      if (!canvasPointerRaf) canvasPointerRaf = requestAnimationFrame(renderCanvasPointer);
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => {
      canvas.style.setProperty('--pack-px', '0px');
      canvas.style.setProperty('--pack-py', '0px');
      canvas.style.setProperty('--orbit-px', '0px');
      canvas.style.setProperty('--orbit-py', '0px');
    });
  }

  function opacityByRange(progress, start, center, end) {
    if (progress <= start || progress >= end) return 0;
    if (progress === center) return 1;
    if (progress < center) return (progress - start) / (center - start);
    return 1 - ((progress - center) / (end - center));
  }

  let targetProgress = 0;
  let currentProgress = 0;
  let ticking = true;
  let pulseTriggered = false;

  function updateTarget() {
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    targetProgress = clamp(-rect.top / scrollable);
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  }

  function updateCrunchBurst(progress) {
    const burstProgress = clamp((progress - 0.68) / 0.32);
    canvas.style.setProperty('--burst-progress', burstProgress.toFixed(4));
    canvas.style.setProperty('--burst-glow-scale', (0.82 + burstProgress * 0.35).toFixed(3));
    canvas.style.setProperty('--burst-glow-opacity', (0.25 + burstProgress * 0.55).toFixed(3));
    canvas.style.setProperty('--rays-opacity', (burstProgress * 0.86).toFixed(3));
    canvas.style.setProperty('--rays-scale', (0.88 + burstProgress * 0.16).toFixed(3));
    canvas.style.setProperty('--trails-opacity', (burstProgress * 0.48).toFixed(3));
    canvas.style.setProperty('--trails-scale', (0.70 + burstProgress * 0.35).toFixed(3));
    canvas.style.setProperty('--crumbs-a-opacity', (burstProgress * 0.68).toFixed(3));
    canvas.style.setProperty('--crumbs-a-scale', (0.72 + burstProgress * 0.26).toFixed(3));
    canvas.style.setProperty('--crumbs-b-opacity', (burstProgress * 0.42).toFixed(3));
    canvas.style.setProperty('--crumbs-b-rotate', `${(burstProgress * 14).toFixed(2)}deg`);
    canvas.style.setProperty('--specks-opacity', (0.08 + burstProgress * 0.52).toFixed(3));
    canvas.style.setProperty('--crumb-cluster-opacity', (burstProgress * 0.40).toFixed(3));
    canvas.style.setProperty('--crumb-cluster-scale', (0.55 + burstProgress * 0.40).toFixed(3));
    canvas.style.setProperty('--herb-cluster-opacity', (burstProgress * 0.45).toFixed(3));
    canvas.style.setProperty('--herb-cluster-y', `${((1 - burstProgress) * 28).toFixed(2)}px`);

    const opacities = [
      opacityByRange(progress, -0.05, 0.08, 0.34),
      opacityByRange(progress, 0.16, 0.35, 0.58),
      opacityByRange(progress, 0.42, 0.62, 0.82),
      clamp((progress - 0.68) / 0.18)
    ];
    layers.forEach((layer, index) => {
      const opacity = clamp(opacities[index]);
      layer.style.opacity = opacity.toFixed(4);
      layer.style.setProperty('--local-visible', opacity.toFixed(4));
    });

    const scale = lerp(1.05, 1.30, progress);
    const rotate = progress < 0.35 ? lerp(0, -2.6, clamp(progress / 0.35)) : lerp(-2.6, 0.7, clamp((progress - 0.35) / 0.65));
    packStack.style.setProperty('--pack-scale', scale.toFixed(3));
    packStack.style.setProperty('--pack-rotate', `${rotate.toFixed(3)}deg`);

    canvas.classList.toggle('interaction-enabled', burstProgress > 0.74 || reducedMotion);
    if (burstProgress > 0.90 && !pulseTriggered && enhancedMotion) {
      pulseTriggered = true;
      canvas.classList.remove('burst-pulse');
      void canvas.offsetWidth;
      canvas.classList.add('burst-pulse');
      window.setTimeout(() => canvas.classList.remove('burst-pulse'), 1050);
    }
    if (burstProgress < 0.42) pulseTriggered = false;

    const isMobile = window.innerWidth <= 760;
    const rect = canvas.getBoundingClientRect();
    const spreadScale = clamp(Math.min(rect.width / 1320, rect.height / 780), 0.66, 1);
    buttons.forEach((button) => {
      const item = getIngredientById(button.dataset.ingredient);
      const pos = isMobile ? item.mobile : item.desktop;
      const ease = reducedMotion ? 1 : (1 - Math.pow(1 - burstProgress, 3));
      const finalX = pos.x * spreadScale;
      const finalY = pos.y * spreadScale;
      button.style.setProperty('--x', `${finalX}px`);
      button.style.setProperty('--y', `${finalY}px`);
      button.style.setProperty('--tx', `${(finalX * ease).toFixed(2)}px`);
      button.style.setProperty('--ty', `${(finalY * ease).toFixed(2)}px`);
      button.style.setProperty('--scale', (0.25 + ease * 0.75).toFixed(4));
      button.style.setProperty('--rr', `${(item.rot * ease).toFixed(2)}deg`);
      button.style.setProperty('--progress', ease.toFixed(4));
      button.style.setProperty('--dim-opacity', Math.max(.5, ease * .58).toFixed(4));
      button.style.pointerEvents = ease > 0.72 ? 'auto' : 'none';
    });

    if (burstProgress < 0.62) {
      clearIngredientState(buttons, orbit, true);
    }
  }

  function render() {
    currentProgress += (targetProgress - currentProgress) * ((!enhancedMotion || reducedMotion) ? 1 : 0.16);
    if (Math.abs(currentProgress - targetProgress) < 0.0008) currentProgress = targetProgress;
    updateCrunchBurst(currentProgress);
    if (Math.abs(currentProgress - targetProgress) > 0.0001) {
      requestAnimationFrame(render);
    } else {
      ticking = false;
    }
  }

  updateTarget();
  requestAnimationFrame(render);
  window.addEventListener('scroll', updateTarget, { passive: true });
  window.addEventListener('resize', updateTarget);
}

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (!grid || !lightbox) return;
  let currentIndex = 0;

  galleryItems.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-item';
    button.style.setProperty('--h', `${item.h}px`);
    button.style.setProperty('--fit', item.fit);
    button.style.setProperty('--object-position', item.pos);
    button.innerHTML = `<img loading="lazy" decoding="async" src="${drive(item.id, 1400)}" alt="${item.title}" /><span class="gallery-overlay"><strong>${item.title}</strong><span>${item.caption}</span></span>`;
    button.addEventListener('click', () => openLightbox(index));
    grid.appendChild(button);
  });

  function openLightbox(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    lightboxImg.src = drive(item.id, 1800);
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => openLightbox(currentIndex - 1));
  nextBtn?.addEventListener('click', () => openLightbox(currentIndex + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (event.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
}

function boot() {
  hydrateDriveImages();
  initCursor();
  initReveal();
  initHeader();
  initTilt();
  initCrunchBurstAnimation();
  initIngredientBand();
  initGallery();
}

document.addEventListener('DOMContentLoaded', boot);
