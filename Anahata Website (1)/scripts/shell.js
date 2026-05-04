// Shared scripts: nav, footer, theme, reveals.
(function() {
  'use strict';

  // Theme: warm | cool | dark
  const root = document.documentElement;
  const saved = localStorage.getItem('anahata-theme') || 'warm';
  root.setAttribute('data-theme', saved);
  window.AnahataSetTheme = function(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem('anahata-theme', t);
    document.querySelectorAll('[data-theme-btn]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.themeBtn === t ? 'true' : 'false');
    });
  };
  window.AnahataGetTheme = () => root.getAttribute('data-theme');

  // Reveals — currently no-op (content visible immediately).
  // Hairline rules animate in via pure CSS keyframe.
  function initReveals() { /* intentionally empty */ }

  // Build nav
  function buildNav(currentPage) {
    const M = window.AnahataMarks;
    const pages = [
      { href: 'index.html', label: 'Home', id: 'home' },
      { href: 'offerings.html', label: 'Offerings', id: 'offerings' },
      { href: 'contact.html', label: 'Contact', id: 'contact' },
    ];
    const nav = document.createElement('nav');
    nav.className = 'nav';
    nav.innerHTML = `
      <div class="shell nav-inner">
        <a href="index.html" class="brand" aria-label="Anahata home">
          <span class="brand-mark" style="color: var(--ink);">${M.logo(28)}</span>
          <span class="brand-name">anahata</span>
        </a>
        <div class="nav-links">
          ${pages.map(p => `
            <a class="nav-link" href="${p.href}" ${p.id === currentPage ? 'aria-current="page"' : ''}>${p.label}</a>
          `).join('')}
        </div>
        <a href="https://wa.me/6596535206" target="_blank" rel="noopener" class="nav-cta">Book a session</a>
      </div>
    `;
    return nav;
  }

  function buildFooter() {
    const M = window.AnahataMarks;
    const f = document.createElement('footer');
    f.className = 'footer';
    f.innerHTML = `
      <div class="shell">
        <div class="footer-grid">
          <div class="footer-brand">
            <div style="display:flex; align-items:center; gap:14px;">
              <span style="color: var(--ink);">${M.logo(36)}</span>
              <span class="brand-name" style="font-size:36px;">anahata</span>
            </div>
            <p class="footer-tag">a space to soften.<br/>to slow down and return to the body.</p>
          </div>
          <div>
            <div class="footer-col-title">Pages</div>
            <ul class="footer-list">
              <li><a href="index.html">Home</a></li>
              <li><a href="offerings.html">Offerings</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-col-title">Sessions</div>
            <ul class="footer-list">
              <li><a href="offerings.html#sound-bath">Sound Bath</a></li>
              <li><a href="offerings.html#professional">Professional Healing</a></li>
              <li><a href="offerings.html#chakra">Chakra Balancing</a></li>
              <li><a href="offerings.html#lotus">Lotus Healing</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-col-title">Connect</div>
            <ul class="footer-list">
              <li><a href="https://wa.me/6596535206" target="_blank" rel="noopener">+65 9653 5206</a></li>
              <li><a href="https://instagram.com/anahata.sg" target="_blank" rel="noopener">@anahata.sg</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span class="meta">© 2025 Anahata · Singapore</span>
          <span class="meta italic" style="font-style:italic;">held with presence, care &amp; intention.</span>
        </div>
      </div>
    `;
    return f;
  }

  window.AnahataMount = function(currentPage) {
    document.body.insertBefore(buildNav(currentPage), document.body.firstChild);
    document.body.appendChild(buildFooter());
    initReveals();
  };

  // Tweaks panel mount (palette only)
  window.AnahataMountTweaks = function() {
    if (!window.parent || window.parent === window) {
      // still listen, the toolbar may not surface but at least the API exists
    }
    let panel = null;
    function makePanel() {
      const p = document.createElement('div');
      p.id = 'tweaks-panel';
      p.style.cssText = `
        position: fixed; right: 20px; bottom: 20px; z-index: 100;
        background: var(--paper); color: var(--ink);
        border: 1px solid var(--rule); padding: 18px 20px 20px;
        font-family: var(--sans); width: 240px;
        box-shadow: 0 12px 40px rgba(42,37,30,.12);
      `;
      p.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
          <span style="font-size:11px; letter-spacing:.26em; text-transform:uppercase; color:var(--ink-mute);">Tweaks</span>
          <button id="tweaks-close" aria-label="Close" style="background:transparent; border:none; color:var(--ink-mute); font-size:18px; line-height:1; padding:0; cursor:pointer;">×</button>
        </div>
        <div style="font-size:11px; letter-spacing:.2em; text-transform:uppercase; color:var(--ink-mute); margin-bottom:10px;">Palette</div>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px;">
          <button data-theme-btn="warm" aria-pressed="false" class="tweak-swatch" title="Warm cream">
            <span style="display:block; height:24px; background:linear-gradient(90deg,#F5EFE6 0 50%, #C9B79C 50% 100%);"></span>
            <span class="tweak-label">Warm</span>
          </button>
          <button data-theme-btn="cool" aria-pressed="false" class="tweak-swatch" title="Cool sage">
            <span style="display:block; height:24px; background:linear-gradient(90deg,#EEF0EC 0 50%, #A6B0A1 50% 100%);"></span>
            <span class="tweak-label">Cool</span>
          </button>
          <button data-theme-btn="dark" aria-pressed="false" class="tweak-swatch" title="Dark ink">
            <span style="display:block; height:24px; background:linear-gradient(90deg,#1A1612 0 50%, #D4B896 50% 100%);"></span>
            <span class="tweak-label">Dark</span>
          </button>
        </div>
      `;
      const style = document.createElement('style');
      style.textContent = `
        .tweak-swatch { background:transparent; border:1px solid var(--rule); padding:4px 4px 6px; cursor:pointer; transition: border-color .25s; display:flex; flex-direction:column; gap:6px; }
        .tweak-swatch:hover { border-color: var(--ink); }
        .tweak-swatch[aria-pressed="true"] { border-color: var(--ink); }
        .tweak-label { font-family: var(--sans); font-size: 10px; letter-spacing:.18em; text-transform:uppercase; color: var(--ink-mute); }
        .tweak-swatch[aria-pressed="true"] .tweak-label { color: var(--ink); }
      `;
      document.head.appendChild(style);
      p.querySelectorAll('[data-theme-btn]').forEach(b => {
        b.addEventListener('click', () => window.AnahataSetTheme(b.dataset.themeBtn));
      });
      p.querySelector('#tweaks-close').addEventListener('click', () => {
        hide();
        if (window.parent !== window) {
          window.parent.postMessage({type: '__edit_mode_dismissed'}, '*');
        }
      });
      // sync pressed state
      const t = window.AnahataGetTheme();
      const btn = p.querySelector(`[data-theme-btn="${t}"]`);
      if (btn) btn.setAttribute('aria-pressed', 'true');
      return p;
    }

    function show() {
      if (!panel) panel = makePanel();
      if (!panel.isConnected) document.body.appendChild(panel);
      panel.style.display = 'block';
    }
    function hide() {
      if (panel) panel.style.display = 'none';
    }

    window.addEventListener('message', e => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') show();
      if (d.type === '__deactivate_edit_mode') hide();
    });
    if (window.parent !== window) {
      window.parent.postMessage({type: '__edit_mode_available'}, '*');
    }
  };
})();
