// nav.js — Shared Top Navigation Bar + Unified .tvg Campaign Controls for Asterism Rhapsody Hub
(function () {
  "use strict";

  // Public navigation links shown across every page
  const NAV_ITEMS = [
    { label: "Hub",          href: "index.html",      aliases: ["", "index.html"] },
    { label: "Star Map",     href: "starmap.html" },
    { label: "Characters",   href: "chargen.html" },
    { label: "Field Manual", href: "rules.html" },
    { label: "Ships",        href: "ships.html" },
    { label: "Lore",         href: "lore.html" },
    { label: "Session",      href: "session.html" },
    { label: "Colonies",     href: "colonies.html" },
    { label: "Timeline",     href: "timeline.html" },
    { label: "Phenotypes",   href: "phenotypes.html" }
  ];

  // Hidden Author Portal route & PIN (triple-click / Shift+click amber beacon, or Alt+Shift+C)
  const HIDDEN_AUTHOR_HREF = "cluster.html";
  const AUTHOR_PIN = "6969";

  const STYLES = `
    #ar-topbar {
      position: sticky; top: 0; z-index: 40;
      background: rgba(7, 11, 18, 0.95);
      border-bottom: 1px solid #1e2f4a;
      backdrop-filter: blur(10px);
      font-family: 'Space Grotesk', system-ui, sans-serif;
      color: #e2e8f0;
    }
    #ar-topbar * { box-sizing: border-box; }
    .ar-nav-inner {
      max-width: 1440px; margin: 0 auto;
      padding: 10px 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      flex-wrap: wrap;
    }
    .ar-nav-left { display: flex; align-items: center; gap: 16px; min-width: 0; }
    .ar-brand-group {
      display: flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .ar-brand {
      display: flex; align-items: center;
      text-decoration: none; color: inherit; flex-shrink: 0;
    }
    .ar-beacon {
      width: 12px; height: 12px; border-radius: 999px;
      background: #070b12; border: 2px solid #f59e0b;
      box-shadow: 0 0 8px #f59e0b; flex-shrink: 0;
      cursor: default; user-select: none;
    }
    .ar-brand-title {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
      color: #f1f5f9; line-height: 1.15;
    }
    .ar-brand:hover .ar-brand-title { color: #f59e0b; }
    .ar-brand-subrow {
      display: flex; align-items: center; gap: 8px; margin-top: 2px;
    }
    .ar-brand-sub {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 9px; letter-spacing: 0.08em; color: #94a3b8; text-transform: uppercase;
    }
    .ar-nav-links {
      display: flex; align-items: center; gap: 3px; flex-wrap: wrap;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px;
    }
    .ar-link {
      padding: 6px 9px; border-radius: 6px;
      border: 1px solid transparent; color: #94a3b8;
      text-decoration: none; transition: all 0.15s ease; white-space: nowrap;
    }
    .ar-link:hover {
      border-color: #1e2f4a; background: #0d1522; color: #ffffff;
    }
    .ar-link.is-active {
      border-color: rgba(56, 189, 248, 0.55);
      background: rgba(56, 189, 248, 0.15);
      color: #bae6fd; font-weight: 600;
    }
    .ar-link.is-soon {
      opacity: 0.45; cursor: not-allowed; pointer-events: none;
    }
    .ar-nav-right { display: flex; align-items: center; gap: 6px; margin-left: auto; flex-wrap: wrap; }
    .ar-store-group {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px; border-radius: 7px;
      border: 1px solid #1e2f4a; background: #070b12;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px;
    }
    .ar-store-pill {
      padding: 3px 6px; border-radius: 5px;
      color: #94a3b8; font-weight: 600; white-space: nowrap;
    }
    .ar-store-pill.is-tvg { color: #6ee7b7; background: rgba(16, 185, 129, 0.12); }
    .ar-store-pill.is-dirty { color: #fde68a; background: rgba(245, 158, 11, 0.16); }
    .ar-store-btn {
      padding: 4px 7px; border-radius: 5px;
      border: 1px solid #1e2f4a; background: #0e1420; color: #e2e8f0;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 10px;
      cursor: pointer; transition: all 0.15s ease; white-space: nowrap;
    }
    .ar-store-btn:hover { border-color: #38bdf8; color: #ffffff; }
    .ar-store-btn.is-save { border-color: rgba(245, 158, 11, 0.55); color: #fde68a; }
    .ar-store-btn.is-save:hover { background: rgba(245, 158, 11, 0.18); }
    .ar-menu-btn {
      display: none; padding: 6px 10px; border-radius: 6px;
      border: 1px solid #1e2f4a; background: #0d1522; color: #cbd5e1;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px;
      cursor: pointer;
    }
    .ar-mobile-drawer {
      display: none; padding: 10px 16px 14px;
      border-top: 1px solid #1e2f4a; background: #080e18;
      grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px;
    }
    .ar-mobile-drawer.is-open { display: grid; }
    @media (max-width: 1160px) {
      .ar-nav-links { display: none; }
      .ar-menu-btn { display: inline-flex; align-items: center; gap: 6px; }
    }

    /* Hidden Author Portal PIN Modal */
    #ar-pin-backdrop {
      position: fixed; inset: 0; z-index: 9999;
      display: none; align-items: center; justify-content: center; padding: 16px;
      background: rgba(5, 8, 14, 0.82); backdrop-filter: blur(6px);
      font-family: 'JetBrains Mono', ui-monospace, monospace;
    }
    #ar-pin-backdrop.is-open { display: flex; }
    .ar-pin-card {
      width: 100%; max-width: 300px;
      background: #0e1420; border: 1px solid rgba(245, 176, 65, 0.55);
      border-radius: 10px; padding: 18px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
      color: #e2e8f0;
    }
    .ar-pin-card.is-error { animation: ar-pin-shake 0.28s ease; border-color: #ef4444; }
    .ar-pin-kicker {
      font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
      color: #f5b041; text-transform: uppercase; margin-bottom: 10px;
    }
    .ar-pin-input {
      width: 100%; padding: 9px 12px; border-radius: 6px;
      border: 1px solid #1e293b; background: #070a10; color: #ffffff;
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 16px; letter-spacing: 0.35em; text-align: center;
      outline: none;
    }
    .ar-pin-input:focus { border-color: #38bdf8; }
    .ar-pin-msg {
      min-height: 16px; margin-top: 8px;
      font-size: 10px; color: #f87171; text-align: center;
    }
    .ar-pin-actions {
      display: flex; gap: 8px; margin-top: 10px;
    }
    .ar-pin-btn {
      flex: 1; padding: 7px 10px; border-radius: 6px;
      font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px;
      font-weight: 700; cursor: pointer; transition: all 0.15s ease;
    }
    .ar-pin-cancel {
      background: #070a10; border: 1px solid #1e293b; color: #94a3b8;
    }
    .ar-pin-cancel:hover { border-color: #475569; color: #ffffff; }
    .ar-pin-submit {
      background: rgba(245, 176, 65, 0.18);
      border: 1px solid rgba(245, 176, 65, 0.65); color: #fde68a;
    }
    .ar-pin-submit:hover { background: rgba(245, 176, 65, 0.3); color: #ffffff; }
    @keyframes ar-pin-shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
  `;

  function getCurrentFile() {
    const seg = (window.location.pathname || "").split("/").pop() || "index.html";
    return seg.toLowerCase();
  }

  function isCurrent(item, currentFile) {
    if (Array.isArray(item.aliases)) return item.aliases.includes(currentFile);
    return item.href.toLowerCase() === currentFile;
  }

  function ensurePinModal() {
    let backdrop = document.getElementById("ar-pin-backdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "ar-pin-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Author Portal Access");
    backdrop.innerHTML = `
      <form class="ar-pin-card" id="ar-pin-form" autocomplete="off">
        <div class="ar-pin-kicker">// AUTHOR PORTAL PIN</div>
        <input
          type="password"
          id="ar-pin-input"
          class="ar-pin-input"
          inputmode="numeric"
          maxlength="12"
          placeholder="••••"
          autocomplete="off"
        />
        <div class="ar-pin-msg" id="ar-pin-msg"></div>
        <div class="ar-pin-actions">
          <button type="button" class="ar-pin-btn ar-pin-cancel" id="ar-pin-cancel">Cancel</button>
          <button type="submit" class="ar-pin-btn ar-pin-submit">Unlock</button>
        </div>
      </form>
    `;
    document.body.appendChild(backdrop);

    const form = backdrop.querySelector("#ar-pin-form");
    const input = backdrop.querySelector("#ar-pin-input");
    const msg = backdrop.querySelector("#ar-pin-msg");
    const cancelBtn = backdrop.querySelector("#ar-pin-cancel");

    const close = () => {
      backdrop.classList.remove("is-open");
      form.classList.remove("is-error");
      input.value = "";
      msg.textContent = "";
    };

    cancelBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) close();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (input.value.trim() === AUTHOR_PIN) {
        close();
        window.location.href = HIDDEN_AUTHOR_HREF;
      } else {
        msg.textContent = "INVALID PIN";
        input.value = "";
        form.classList.remove("is-error");
        void form.offsetWidth; // restart shake animation
        form.classList.add("is-error");
        input.focus();
      }
    });

    return backdrop;
  }

  function promptAuthorPortal() {
    if (getCurrentFile() === HIDDEN_AUTHOR_HREF.toLowerCase()) return;
    const backdrop = ensurePinModal();
    const input = backdrop.querySelector("#ar-pin-input");
    const msg = backdrop.querySelector("#ar-pin-msg");
    msg.textContent = "";
    input.value = "";
    backdrop.classList.add("is-open");
    setTimeout(() => input.focus(), 20);
  }

  function ensureStoreScript() {
    return new Promise((resolve) => {
      if (window.AsterismStore) return resolve(window.AsterismStore);
      const existing = document.querySelector('script[src*="asterism-store.js"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(window.AsterismStore), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "asterism-store.js";
      s.onload = () => resolve(window.AsterismStore);
      s.onerror = () => resolve(null);
      document.head.appendChild(s);
    });
  }

  function updateStoreBadge(pillEl, meta) {
    if (!pillEl || !meta) return;
    if (meta.dirty) {
      pillEl.textContent = meta.fileName ? `${meta.fileName} *` : "UNSAVED *";
      pillEl.className = "ar-store-pill is-dirty";
      pillEl.title = "Unsaved changes — click Save .tvg to write to disk";
    } else if (meta.source === "TVG") {
      pillEl.textContent = meta.fileName || "TVG";
      pillEl.className = "ar-store-pill is-tvg";
      pillEl.title = `Loaded from ${meta.fileName}`;
    } else {
      pillEl.textContent = "CANON";
      pillEl.className = "ar-store-pill";
      pillEl.title = "Using base official canon";
    }
  }

  function mountNav() {
    const mount = document.getElementById("asterism-nav");
    if (!mount) return;

    if (!document.getElementById("ar-nav-styles")) {
      const styleEl = document.createElement("style");
      styleEl.id = "ar-nav-styles";
      styleEl.textContent = STYLES;
      document.head.appendChild(styleEl);
    }

    const subtitle = mount.dataset.subtitle || "COMMAND HUB";
    const statusId = mount.dataset.statusId || "";
    const hideStore = mount.dataset.hideStore === "true";
    const currentFile = getCurrentFile();

    const rightSlotNodes = Array.from(mount.childNodes);

    const linksHtml = NAV_ITEMS.map((item) => {
      const active = isCurrent(item, currentFile);
      const cls = `ar-link${active ? " is-active" : ""}${item.soon ? " is-soon" : ""}`;
      const aria = active ? ' aria-current="page"' : "";
      const title = item.soon ? ' title="Coming soon"' : "";
      return `<a href="${item.href}" class="${cls}"${aria}${title}>${item.label}</a>`;
    }).join("");

    const statusHtml = statusId
      ? `<span id="${statusId}" style="font-family:'JetBrains Mono',monospace;font-size:8.5px;padding:1px 6px;border-radius:4px;border:1px solid #334155;background:#0f172a;color:#94a3b8;">LOADING...</span>`
      : "";

    const storeHtml = hideStore
      ? ""
      : `
          <div class="ar-store-group" id="ar-store-controls">
            <span class="ar-store-pill" id="ar-store-pill">CANON</span>
            <button type="button" class="ar-store-btn" id="ar-btn-load-tvg" title="Load a campaign .tvg file into all modules">Load .tvg</button>
            <button type="button" class="ar-store-btn is-save" id="ar-btn-save-tvg" title="Save all module updates to .tvg">Save .tvg</button>
          </div>`;

    const header = document.createElement("header");
    header.id = "ar-topbar";
    header.innerHTML = `
      <div class="ar-nav-inner">
        <div class="ar-nav-left">
          <div class="ar-brand-group">
            <span class="ar-beacon" id="ar-author-beacon" aria-hidden="true"></span>
            <a href="index.html" class="ar-brand">
              <div>
                <div class="ar-brand-title">ASTERISM RHAPSODY</div>
                <div class="ar-brand-subrow">
                  <span class="ar-brand-sub">${subtitle}</span>
                  ${statusHtml}
                </div>
              </div>
            </a>
          </div>
          <nav class="ar-nav-links" aria-label="Primary Navigation">${linksHtml}</nav>
        </div>
        <div class="ar-nav-right" id="ar-nav-right">
          ${storeHtml}
          <button type="button" class="ar-menu-btn" id="ar-menu-toggle" aria-expanded="false">MENU &#9776;</button>
        </div>
      </div>
      <nav class="ar-mobile-drawer" id="ar-mobile-drawer" aria-label="Mobile Navigation">${linksHtml}</nav>
    `;

    mount.replaceWith(header);

    const rightSlot = header.querySelector("#ar-nav-right");
    const menuBtn = header.querySelector("#ar-menu-toggle");
    const insertAnchor = header.querySelector("#ar-store-controls") || menuBtn;
    rightSlotNodes.forEach((node) => {
      if (node.nodeType === 1) rightSlot.insertBefore(node, insertAnchor);
    });

    const drawer = header.querySelector("#ar-mobile-drawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    // Hidden trigger 1: Triple-click (or Shift+Click) the amber beacon dot
    const beaconEl = header.querySelector("#ar-author-beacon");
    if (beaconEl) {
      let clicks = 0;
      let timer = null;
      beaconEl.addEventListener("click", (e) => {
        if (e.shiftKey) {
          promptAuthorPortal();
          return;
        }
        clicks += 1;
        clearTimeout(timer);
        if (clicks >= 3) {
          clicks = 0;
          promptAuthorPortal();
        } else {
          timer = setTimeout(() => { clicks = 0; }, 900);
        }
      });
    }

    // Hidden trigger 2: Alt + Shift + C keyboard shortcut
    document.addEventListener("keydown", (e) => {
      if (!e.altKey || !e.shiftKey || e.code !== "KeyC") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || document.activeElement?.isContentEditable) return;
      e.preventDefault();
      promptAuthorPortal();
    });

    const pillEl = header.querySelector("#ar-store-pill");
    const loadBtn = header.querySelector("#ar-btn-load-tvg");
    const saveBtn = header.querySelector("#ar-btn-save-tvg");

    ensureStoreScript().then(async (store) => {
      if (!store) return;
      await store.init();
      if (!pillEl || !loadBtn || !saveBtn) return;

      updateStoreBadge(pillEl, store.getMeta());
      store.subscribe(({ meta }) => updateStoreBadge(pillEl, meta));

      loadBtn.addEventListener("click", async () => {
        try {
          const res = await store.loadFromFile();
          if (res.ok) updateStoreBadge(pillEl, store.getMeta());
          else if (res.error) alert(`Could not load .tvg file: ${res.error}`);
        } catch (err) {
          alert(`Could not load .tvg file: ${err.message}`);
        }
      });

      saveBtn.addEventListener("click", async () => {
        try {
          const res = await store.saveToFile();
          if (res.ok) {
            updateStoreBadge(pillEl, store.getMeta());
            const prev = saveBtn.textContent;
            saveBtn.textContent = "Saved!";
            setTimeout(() => (saveBtn.textContent = prev), 1400);
          }
        } catch (err) {
          alert(`Could not save .tvg file: ${err.message}`);
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountNav);
  } else {
    mountNav();
  }
})();
