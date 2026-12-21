// nav.js — Shared Top Navigation Bar for Asterism Rhapsody Hub
(function () {
  "use strict";

  // Edit this single array to add, rename, or reorder modules across EVERY page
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
    .ar-brand {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none; color: inherit; flex-shrink: 0;
    }
    .ar-beacon {
      width: 12px; height: 12px; border-radius: 999px;
      background: #070b12; border: 2px solid #f59e0b;
      box-shadow: 0 0 8px #f59e0b; flex-shrink: 0;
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
    .ar-nav-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }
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
  `;

  function getCurrentFile() {
    const seg = (window.location.pathname || "").split("/").pop() || "index.html";
    return seg.toLowerCase();
  }

  function isCurrent(item, currentFile) {
    if (Array.isArray(item.aliases)) return item.aliases.includes(currentFile);
    return item.href.toLowerCase() === currentFile;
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
    const currentFile = getCurrentFile();

    // Preserve any page-specific right-side tools (e.g. search bar, export button)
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

    const header = document.createElement("header");
    header.id = "ar-topbar";
    header.innerHTML = `
      <div class="ar-nav-inner">
        <div class="ar-nav-left">
          <a href="index.html" class="ar-brand">
            <span class="ar-beacon"></span>
            <div>
              <div class="ar-brand-title">ASTERISM RHAPSODY</div>
              <div class="ar-brand-subrow">
                <span class="ar-brand-sub">${subtitle}</span>
                ${statusHtml}
              </div>
            </div>
          </a>
          <nav class="ar-nav-links" aria-label="Primary Navigation">${linksHtml}</nav>
        </div>
        <div class="ar-nav-right" id="ar-nav-right">
          <button type="button" class="ar-menu-btn" id="ar-menu-toggle" aria-expanded="false">MENU &#9776;</button>
        </div>
      </div>
      <nav class="ar-mobile-drawer" id="ar-mobile-drawer" aria-label="Mobile Navigation">${linksHtml}</nav>
    `;

    mount.replaceWith(header);

    // Move any preserved page-specific controls into the right slot (before mobile button)
    const rightSlot = header.querySelector("#ar-nav-right");
    const menuBtn = header.querySelector("#ar-menu-toggle");
    rightSlotNodes.forEach((node) => {
      if (node.nodeType === 1) rightSlot.insertBefore(node, menuBtn);
    });

    const drawer = header.querySelector("#ar-mobile-drawer");
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountNav);
  } else {
    mountNav();
  }
})();
