(() => {
  'use strict';
  if (window.__fsuInit) return;
  window.__fsuInit = true;

  const ROOT = '[data-fsu-root],.fsu-widget';
  const BTN = '[data-fsu-add-btn],.fsu-add-btn';
  const MUT_RE = /\/cart\/(add|change|update|clear)(\.js)?(\?|$)/i;
  const BOX = 'cart-drawer,#CartDrawer,.cart-drawer,.drawer';
  const TARGETS = [
    'cart-drawer-items:not(.is-empty)', '.cart-drawer__body', '.drawer__inner',
    '#CartDrawer', 'cart-drawer-items', 'form[action="/cart"]', 'form[action$="/cart"]',
  ];

  const rawFetch = typeof fetch === 'function' ? fetch.bind(window) : null;
  let timer = null, raf = null, lastCart = null, ownAdd = false, busy = false;

  const shopRoot = () => (window.Shopify?.routes?.root) || '/';
  const roots = () => Array.from(document.querySelectorAll(ROOT));

  function fmt(cents, currency, locale) {
    const val = (Number(cents) || 0) / 100;
    const curr = currency || window.Shopify?.currency?.active || 'USD';
    const loc = locale || document.documentElement.lang || navigator.language || 'en-US';
    try { return new Intl.NumberFormat(loc, { style: 'currency', currency: curr }).format(val); }
    catch (_e) { return `${val.toFixed(2)} ${curr}`; }
  }
  function urlFor(root, type) {
    const base = root?.dataset?.[type === 'add' ? 'fsuCartAddUrl' : 'fsuCartUrl'];
    return base ? (base.endsWith('.js') ? base : `${base}.js`) : `${shopRoot()}${type === 'add' ? 'cart/add.js' : 'cart.js'}`;
  }
  function findTarget(tpl) {
    const custom = (tpl.dataset.fsuCustomSelector || '').trim();
    for (const sel of custom ? [custom, ...TARGETS] : TARGETS) {
      if (!sel) continue;
      try { const el = document.querySelector(sel); if (el) return el; }
      catch (_e) { /* skip */ }
    }
    return null;
  }

  function injectEmbedWidget() {
    const tpl = document.getElementById('fsu-widget-template');
    if (!tpl || tpl.tagName !== 'TEMPLATE' || busy) return null;
    const target = findTarget(tpl);
    if (!target) return null;
    const box = target.closest(BOX);
    if (target.querySelector(ROOT) || box?.querySelector(ROOT)) return null;

    busy = true;
    let node = null;
    try {
      const frag = tpl.content.cloneNode(true);
      node = frag.querySelector(ROOT);
      if (node) {
        node.dataset.fsuInjected = 'true';
        target.prepend(frag);
        if (lastCart) render(node, lastCart);
      }
    } finally { busy = false; }
    return node;
  }

  function render(root, cart) {
    if (!root || !cart) return;
    const ds = root.dataset;
    const goal = Math.max(parseInt(ds.fsuThreshold, 10) || 0, 0);
    const total = Math.max(Number(cart.total_price) || 0, 0);
    const rem = Math.max(goal - total, 0);
    const pct = goal > 0 ? Math.min((total / goal) * 100, 100) : 100;
    const done = rem <= 0;

    ds.fsuCartTotal = String(total);
    root.classList.toggle('fsu-container--goal-reached', done);

    const amt = fmt(rem, cart.currency || ds.fsuCurrency || 'USD', ds.fsuLocale);
    const msg = done
      ? ds.fsuSuccessMessage || '¡Felicidades! Tienes envío gratis'
      : (ds.fsuProgressMessage || 'Te faltan {amount} para envío gratis').replace(/\{\{?\s*amount\s*\}?\}/g, amt);

    const msgEl = root.querySelector('[data-fsu-message]');
    if (msgEl) msgEl.textContent = msg;
    const fill = root.querySelector('[data-fsu-progress-fill]');
    if (fill) fill.style.width = `${pct.toFixed(2)}%`;
    const track = root.querySelector('[data-fsu-progress-track]');
    if (track) {
      track.setAttribute('aria-valuenow', String(Math.round(pct)));
      track.setAttribute('aria-label', msg);
    }

    const items = Array.isArray(cart.items) ? cart.items : [];
    const vIds = new Set(items.map((x) => String(x.variant_id)));
    const pIds = new Set(items.map((x) => String(x.product_id)));
    let visible = 0;
    root.querySelectorAll('[data-fsu-upsell-item]').forEach((el) => {
      const { fsuVariantId: v = '', fsuProductId: p = '', fsuAvailable: a } = el.dataset;
      const avail = a !== 'false' && v !== '';
      const inCart = Boolean((v && vIds.has(v)) || (p && pIds.has(p)));
      const hide = !avail || inCart;
      el.dataset.fsuInCart = String(inCart);
      el.classList.toggle('fsu-upsell-item--in-cart', inCart);
      el.classList.toggle('fsu-upsell-item--sold-out', !avail);
      el.classList.toggle('fsu-is-hidden', hide);
      if (hide) el.setAttribute('aria-hidden', 'true');
      else { el.removeAttribute('aria-hidden'); visible += 1; }
    });

    const sec = root.querySelector('[data-fsu-upsell-section]');
    if (sec) sec.classList.toggle('fsu-is-hidden', done || visible === 0);
  }

  async function updateProgressBar(prefetched) {
    injectEmbedWidget();
    const list = roots();
    if (!list.length) return null;
    try {
      let cart = prefetched;
      if (!cart) {
        if (!rawFetch) return null;
        const res = await rawFetch(urlFor(list[0], 'cart'), {
          headers: { Accept: 'application/json' }, credentials: 'same-origin', cache: 'no-store',
        });
        if (!res.ok) return null;
        cart = await res.json();
      }
      lastCart = cart;
      list.forEach((r) => render(r, cart));
      return cart;
    } catch (_e) { return null; }
  }

  function sync(ms = 120) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timer = null; updateProgressBar(); }, ms);
  }

  async function notifyTheme(cart) {
    const detail = { cart, source: 'fsu' };
    ['cart:updated', 'cart:refresh'].forEach((ev) => {
      document.dispatchEvent(new CustomEvent(ev, { bubbles: true, detail }));
      window.dispatchEvent(new CustomEvent(ev, { detail }));
    });
    try {
      const d = document.querySelector('cart-drawer');
      if (d?.getSectionsToRender && d?.renderContents && rawFetch) {
        const ids = d.getSectionsToRender().map((s) => s.id).filter(Boolean);
        if (ids.length) {
          const res = await rawFetch(`${shopRoot()}?sections=${encodeURIComponent(ids.join(','))}`, {
            credentials: 'same-origin', cache: 'no-store',
          });
          if (res.ok) d.renderContents({ sections: await res.json() });
        }
      }
    } catch (_e) { /* ignore */ }
  }
  async function onAdd(btn) {
    if (!btn || btn.disabled || btn.classList.contains('fsu-loading')) return;
    const vId = parseInt(btn.dataset.variantId, 10);
    if (!Number.isInteger(vId) || vId <= 0) return;

    btn.disabled = true;
    btn.classList.add('fsu-loading');
    btn.setAttribute('aria-busy', 'true');
    ownAdd = true;
    try {
      const res = await (rawFetch || fetch.bind(window))(urlFor(btn.closest(ROOT), 'add'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ items: [{ id: vId, quantity: 1 }] }),
      });
      if (!res.ok) return;
      const cart = await updateProgressBar();
      await notifyTheme(cart);
      injectEmbedWidget();
      if (cart) updateProgressBar(cart);
    } catch (_e) { /* ignore */ } finally {
      ownAdd = false;
      btn.disabled = false;
      btn.classList.remove('fsu-loading');
      btn.removeAttribute('aria-busy');
    }
  }

  function hookNet() {
    if (rawFetch) {
      window.fetch = function fsuFetch(...args) {
        const url = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';
        const p = rawFetch(...args);
        if (MUT_RE.test(url) && !ownAdd) p.then((r) => { if (r?.ok) sync(); }).catch(() => {});
        return p;
      };
    }
    if (typeof XMLHttpRequest !== 'undefined') {
      const { open, send } = XMLHttpRequest.prototype;
      XMLHttpRequest.prototype.open = function fsuOpen(m, u, ...rest) {
        this.__fsuUrl = typeof u === 'string' ? u : '';
        return open.call(this, m, u, ...rest);
      };
      XMLHttpRequest.prototype.send = function fsuSend(...args) {
        if (this.__fsuUrl && MUT_RE.test(this.__fsuUrl) && !ownAdd) {
          this.addEventListener('load', function done() {
            if (this.status >= 200 && this.status < 300) sync();
          }, { once: true });
        }
        return send.apply(this, args);
      };
    }
  }

  function hookDom() {
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    new MutationObserver((list) => {
      if (busy) return;
      let changed = false, added = false;
      for (const m of list) {
        const t = m.target?.nodeType === 1 ? m.target : null;
        if (t?.closest(ROOT)) continue;
        if (m.addedNodes.length || m.removedNodes.length) changed = true;
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && (n.matches(ROOT) || n.querySelector(ROOT))) { added = true; break; }
        }
      }
      if (!changed) return;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = null;
        if (injectEmbedWidget() || added) {
          if (lastCart) roots().forEach((r) => render(r, lastCart));
          sync(80);
        }
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    document.addEventListener('click', (e) => {
      const btn = e.target instanceof Element ? e.target.closest(BTN) : null;
      if (!btn) return;
      e.preventDefault();
      onAdd(btn);
    });
    document.addEventListener('shopify:section:load', () => { injectEmbedWidget(); updateProgressBar(); });
    ['cart:updated', 'cart:refresh'].forEach((ev) => {
      document.addEventListener(ev, (e) => { if (e?.detail?.source !== 'fsu') { injectEmbedWidget(); sync(); } });
    });
    hookNet();
    hookDom();
    injectEmbedWidget();
    updateProgressBar();
  }

  window.FSU = { updateProgressBar, injectEmbedWidget };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
