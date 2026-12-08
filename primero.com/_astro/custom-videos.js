(function () {
  const STYLE_ID = 'custom-service-videos-style';
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .csv-stage {
        position: relative;
        width: 100%;
        height: calc(100% - 56px);
        min-height: 220px;
        background: linear-gradient(145deg, #071426 0%, #0b2240 55%, #071933 100%);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #f8fafc;
        user-select: none;
      }
      .csv-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px);
        background-size: 28px 28px;
        pointer-events: none;
      }
      .csv-scene {
        position: relative;
        width: 88%;
        max-width: 420px;
        height: 170px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .csv-overlay {
        position: relative;
        z-index: 5;
        margin-top: 10px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: #e0f2fe;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
        opacity: 0;
        animation: csv-overlay-in 3s ease-in-out infinite;
      }
      .csv-progress {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        width: 100%;
        background: rgba(255, 255, 255, 0.1);
      }
      .csv-progress-bar {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #38bdf8, #34d399);
        animation: csv-bar 3s linear infinite;
      }
      @keyframes csv-bar {
        0% { width: 0%; }
        100% { width: 100%; }
      }
      @keyframes csv-overlay-in {
        0%, 10% { opacity: 0; transform: translateY(6px); }
        20%, 88% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-4px); }
      }

      /* 1. Business Email & Collaboration */
      .csv-email-notif {
        position: absolute;
        top: 10px;
        left: 16px;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.5);
        border-radius: 10px;
        padding: 8px 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 11px;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
        animation: csv-e-notif 3s ease-in-out infinite;
      }
      .csv-email-doc {
        width: 210px;
        height: 105px;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 10px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        animation: csv-e-doc 3s ease-in-out infinite;
      }
      .csv-doc-line {
        height: 7px;
        border-radius: 4px;
        background: rgba(148, 163, 184, 0.35);
      }
      .csv-doc-line.active {
        background: linear-gradient(90deg, #38bdf8, #818cf8);
        width: 75%;
      }
      .csv-avatars {
        display: flex;
        gap: 6px;
        margin-top: auto;
      }
      .csv-avatar {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        font-size: 9px;
        font-weight: 700;
        display: grid;
        place-items: center;
        color: #0f172a;
      }
      .csv-email-sent {
        position: absolute;
        bottom: 10px;
        right: 14px;
        background: rgba(16, 185, 129, 0.2);
        border: 1px solid #34d399;
        color: #6ee7b7;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 11px;
        font-weight: 600;
        animation: csv-e-sent 3s ease-in-out infinite;
      }
      @keyframes csv-e-notif {
        0% { opacity: 0; transform: translateY(-12px) scale(0.92); }
        12%, 35% { opacity: 1; transform: translateY(0) scale(1); }
        45%, 100% { opacity: 0.25; transform: translateY(-4px) scale(0.96); }
      }
      @keyframes csv-e-doc {
        0%, 28% { opacity: 0.25; transform: scale(0.95); }
        38%, 70% { opacity: 1; transform: scale(1); }
        85%, 100% { opacity: 0.6; transform: scale(0.98); }
      }
      @keyframes csv-e-sent {
        0%, 62% { opacity: 0; transform: translateY(10px) scale(0.9); }
        74%, 94% { opacity: 1; transform: translateY(0) scale(1); }
        100% { opacity: 0; }
      }

      /* 2. Cloud Solutions */
      .csv-cloud-wrap {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .csv-cloud-icon {
        width: 78px;
        height: 52px;
        color: #38bdf8;
        filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.45));
        animation: csv-c-pulse 3s ease-in-out infinite;
      }
      .csv-file-chip {
        position: absolute;
        left: 26px;
        background: rgba(255, 255, 255, 0.12);
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 6px;
        padding: 5px 9px;
        font-size: 10px;
        animation: csv-c-file 3s ease-in-out infinite;
      }
      .csv-devices {
        position: absolute;
        right: 22px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        animation: csv-c-devices 3s ease-in-out infinite;
      }
      .csv-dev-pill {
        background: rgba(52, 211, 153, 0.16);
        border: 1px solid rgba(52, 211, 153, 0.55);
        color: #a7f3d0;
        border-radius: 8px;
        padding: 5px 10px;
        font-size: 10px;
        font-weight: 600;
      }
      @keyframes csv-c-file {
        0% { opacity: 0; transform: translateX(-14px); }
        15% { opacity: 1; transform: translateX(0); }
        34% { opacity: 0; transform: translateX(95px) scale(0.6); }
        100% { opacity: 0; }
      }
      @keyframes csv-c-pulse {
        0%, 25% { transform: scale(1); }
        38%, 62% { transform: scale(1.12); }
        100% { transform: scale(1); }
      }
      @keyframes csv-c-devices {
        0%, 35% { opacity: 0; transform: translateX(-18px) scale(0.9); }
        48%, 92% { opacity: 1; transform: translateX(0) scale(1); }
        100% { opacity: 0; }
      }

      /* 3. Domain & Web Hosting */
      .csv-browser {
        width: 270px;
        height: 135px;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
      }
      .csv-browser-bar {
        height: 28px;
        background: rgba(30, 41, 59, 0.95);
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 10px;
        font-size: 11px;
        color: #cbd5e1;
      }
      .csv-lock {
        color: #34d399;
        font-weight: 700;
        animation: csv-d-lock 3s ease-in-out infinite;
      }
      .csv-domain-txt {
        white-space: nowrap;
        overflow: hidden;
        animation: csv-d-type 3s steps(18, end) infinite;
      }
      .csv-browser-body {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        animation: csv-d-body 3s ease-in-out infinite;
      }
      .csv-hero-box {
        height: 44px;
        border-radius: 6px;
        background: linear-gradient(90deg, rgba(56, 189, 248, 0.35), rgba(99, 102, 241, 0.35));
      }
      @keyframes csv-d-type {
        0% { width: 0; }
        28%, 100% { width: 140px; }
      }
      @keyframes csv-d-body {
        0%, 32% { opacity: 0; transform: translateY(10px); }
        48%, 94% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; }
      }
      @keyframes csv-d-lock {
        0%, 64% { opacity: 0; transform: scale(0.5); }
        76%, 95% { opacity: 1; transform: scale(1.1); }
        100% { opacity: 0; }
      }

      /* 4. IT Support & Management */
      .csv-it-card {
        width: 250px;
        padding: 14px;
        border-radius: 12px;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.28);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .csv-it-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        padding: 6px 10px;
        border-radius: 8px;
      }
      .csv-it-warn {
        background: rgba(245, 158, 11, 0.16);
        border: 1px solid rgba(245, 158, 11, 0.5);
        color: #fcd34d;
        animation: csv-i-warn 3s ease-in-out infinite;
      }
      .csv-it-fix {
        background: rgba(56, 189, 248, 0.16);
        border: 1px solid rgba(56, 189, 248, 0.45);
        color: #7dd3fc;
        animation: csv-i-fix 3s ease-in-out infinite;
      }
      .csv-it-ok {
        background: rgba(16, 185, 129, 0.2);
        border: 1px solid rgba(52, 211, 153, 0.65);
        color: #6ee7b7;
        font-weight: 600;
        animation: csv-i-ok 3s ease-in-out infinite;
      }
      @keyframes csv-i-warn {
        0% { opacity: 0; transform: scale(0.94); }
        12%, 34% { opacity: 1; transform: scale(1); }
        45%, 100% { opacity: 0.3; }
      }
      @keyframes csv-i-fix {
        0%, 30% { opacity: 0; transform: translateX(-8px); }
        44%, 66% { opacity: 1; transform: translateX(0); }
        78%, 100% { opacity: 0.35; }
      }
      @keyframes csv-i-ok {
        0%, 64% { opacity: 0; transform: translateY(6px); }
        76%, 96% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  const SCENES = {
    email: {
      overlay: 'Connect. Communicate. Collaborate.',
      html: `
        <div class="csv-scene">
          <div class="csv-email-notif"><span>✉️</span><span>New message from Team</span></div>
          <div class="csv-email-doc">
            <div class="csv-doc-line active"></div>
            <div class="csv-doc-line" style="width:90%"></div>
            <div class="csv-doc-line" style="width:60%"></div>
            <div class="csv-avatars">
              <div class="csv-avatar" style="background:#38bdf8">A</div>
              <div class="csv-avatar" style="background:#a78bfa">M</div>
              <div class="csv-avatar" style="background:#34d399">S</div>
            </div>
          </div>
          <div class="csv-email-sent">✓ Delivered</div>
        </div>
      `
    },
    cloud: {
      overlay: 'Everything Connected. Everywhere.',
      html: `
        <div class="csv-scene">
          <div class="csv-cloud-wrap">
            <div class="csv-file-chip">📄 Q4-Report.pdf</div>
            <svg class="csv-cloud-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
            </svg>
            <div class="csv-devices">
              <div class="csv-dev-pill">💻 Laptop Synced</div>
              <div class="csv-dev-pill">📱 Mobile Synced</div>
            </div>
          </div>
        </div>
      `
    },
    domain: {
      overlay: 'From Domain to Digital Presence.',
      html: `
        <div class="csv-scene">
          <div class="csv-browser">
            <div class="csv-browser-bar">
              <span class="csv-lock">🔒</span>
              <span class="csv-domain-txt">https://yourbrand.com</span>
            </div>
            <div class="csv-browser-body">
              <div class="csv-hero-box"></div>
              <div class="csv-doc-line" style="width:80%"></div>
              <div class="csv-doc-line" style="width:55%"></div>
            </div>
          </div>
        </div>
      `
    },
    it: {
      overlay: 'Proactive Care. Zero Downtime.',
      html: `
        <div class="csv-scene">
          <div class="csv-it-card">
            <div class="csv-it-row csv-it-warn"><span>⚠️ System Warning</span><span>0–1s</span></div>
            <div class="csv-it-row csv-it-fix"><span>🛠️ Support Resolving...</span><span>1–2s</span></div>
            <div class="csv-it-row csv-it-ok"><span>🟢 All Systems Operational</span><span>2–3s</span></div>
          </div>
        </div>
      `
    }
  };

  function detectType(card) {
    const wt = (card.querySelector('.e44-wt')?.textContent || '').toLowerCase();
    const secText = (card.closest('section, article, .qh, .qh-item, div')?.textContent || '').toLowerCase();
    const combined = wt + ' ' + secText;
    if (combined.includes('ontology') || combined.includes('business email')) return 'email';
    if (combined.includes('business intelligence') || combined.includes('cloud solutions')) return 'cloud';
    if (combined.includes('agent') || combined.includes('domain')) return 'domain';
    if (combined.includes('internal') || combined.includes('it support')) return 'it';
    return null;
  }

  function mountScene(card) {
    if (card.dataset.csvMounted === '1') return;
    const type = detectType(card);
    if (!type || !SCENES[type]) return;
    card.dataset.csvMounted = '1';

    // Remove existing iframe, canvas, or video inside the card (keep .e44-strip)
    Array.from(card.children).forEach((child) => {
      if (!child.classList.contains('e44-strip')) {
        child.remove();
      }
    });

    const stage = document.createElement('div');
    stage.className = 'csv-stage';
    stage.innerHTML = `
      <div class="csv-grid"></div>
      ${SCENES[type].html}
      <div class="csv-overlay">${SCENES[type].overlay}</div>
      <div class="csv-progress"><div class="csv-progress-bar"></div></div>
    `;
    card.appendChild(stage);

    const world = card.closest('.e44-world');
    const againBtn = world?.parentElement?.querySelector('.e44-again');
    if (againBtn && !againBtn.dataset.csvHooked) {
      againBtn.dataset.csvHooked = '1';
      againBtn.addEventListener('click', () => {
        const clone = stage.cloneNode(true);
        stage.replaceWith(clone);
      });
    }
  }

  function scan() {
    document.querySelectorAll('.e44-card').forEach(mountScene);
  }

  const observer = new MutationObserver(scan);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  } else {
    scan();
  }
})();
