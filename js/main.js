/**
 * JANTI'S DOG GROOMING - MAIN JAVASCRIPT
 * Fully accessible, mobile-optimized, modern Vanilla JS.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Update Footer Year Dynamically
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('.current-year').forEach((el) => {
    el.textContent = currentYear;
  });

  // 2. Modern Navigation Drawer (<dialog> based on Modern Web Guidance)
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('drawer-open-btn');
  const closeBtn = document.getElementById('drawer-close-btn');

  if (drawer && openBtn && closeBtn) {
    const scroller = drawer.querySelector('.drawer-scroller');
    const sheet = drawer.querySelector('.drawer-sheet');

    function openDrawer() {
      drawer.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
      if (scroller) {
        scroller.scrollTo({ left: 0, behavior: 'auto' });
      }
    }

    function closeDrawer() {
      if (scroller) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
      }
      setTimeout(() => {
        if (drawer.open) {
          drawer.close();
          openBtn.setAttribute('aria-expanded', 'false');
          openBtn.focus();
        }
      }, 200);
    }

    openBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);

    // Light-dismiss: click outside drawer sheet
    drawer.addEventListener('click', (event) => {
      if (sheet && !sheet.contains(event.target)) {
        closeDrawer();
      }
    });

    // Close on Escape key
    drawer.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDrawer();
    });

    // Close drawer when a navigation link is clicked
    drawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });
  }

  // 3. FAQ Accordion Expand/Collapse All (Invoker Commands + Baseline Fallback)
  const faqAccordion = document.getElementById('faq-accordion');
  if (faqAccordion) {
    const toggleAllBtn = faqAccordion.querySelector('[command="--toggle-all"]');

    const setAllItems = (expand) => {
      faqAccordion.querySelectorAll(':scope > details').forEach((details) => {
        details.open = expand;
      });
      syncToggleButton();
    };

    const syncToggleButton = () => {
      if (!toggleAllBtn) return;
      const items = faqAccordion.querySelectorAll(':scope > details');
      const allOpen = items.length > 0 && Array.prototype.every.call(items, (d) => d.open);
      toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    };

    if (Object.hasOwn(HTMLButtonElement.prototype, 'commandForElement')) {
      faqAccordion.addEventListener('command', (event) => {
        if (event.command !== '--toggle-all') return;
        const expand = event.source.getAttribute('aria-expanded') !== 'true';
        setAllItems(expand);
      });
    } else if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
        setAllItems(expand);
      });
    }

    faqAccordion.addEventListener('toggle', (event) => {
      if (event.target.parentElement !== faqAccordion || event.target.tagName !== 'DETAILS') return;
      syncToggleButton();
    }, { capture: true });

    syncToggleButton();
  }

  // 4. Decorative Dog & Cat Paw Prints (Varying Sizes Across Site)
  const DOG_PAW_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true">'
    + '<ellipse cx="14" cy="27" rx="6.2" ry="8.5" transform="rotate(-22 14 27)"/>'
    + '<ellipse cx="25.5" cy="16" rx="6.2" ry="8.8" transform="rotate(-7 25.5 16)"/>'
    + '<ellipse cx="38.5" cy="16" rx="6.2" ry="8.8" transform="rotate(7 38.5 16)"/>'
    + '<ellipse cx="50" cy="27" rx="6.2" ry="8.5" transform="rotate(22 50 27)"/>'
    + '<path d="M32 29c-9 0-16.5 8.5-16.5 16.2 0 5.4 4.1 8.8 9.2 8.8 3.2 0 5.3-1.6 7.3-1.6s4.1 1.6 7.3 1.6c5.1 0 9.2-3.4 9.2-8.8C48.5 37.5 41 29 32 29z"/>'
    + '</svg>';

  const CAT_PAW_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true">'
    + '<circle cx="15" cy="28" r="5.4"/>'
    + '<circle cx="25.5" cy="18.5" r="5.6"/>'
    + '<circle cx="38.5" cy="18.5" r="5.6"/>'
    + '<circle cx="49" cy="28" r="5.4"/>'
    + '<path d="M32 30c-5.2 0-8.5 3.6-10.2 6.8-2.8 1.5-5.3 4.6-4.5 8.3.9 4.2 5.4 6.2 9.4 4.5 1.8-.8 3.5-1.1 5.3-1.1s3.5.3 5.3 1.1c4 1.7 8.5-.3 9.4-4.5.8-3.7-1.7-6.8-4.5-8.3C40.5 33.6 37.2 30 32 30z"/>'
    + '</svg>';

  const PAW_PRESETS = [
    // Preset 0: Hero / Top sections — playful dog + cat corner trails
    [
      { type: 'cat', top: '16%', left: '4%', size: 24, rot: 28, color: 'var(--color-green-dark)', opacity: 0.34 },
      { type: 'cat', top: '28%', left: '8%', size: 19, rot: 14, color: 'var(--color-brown-light)', opacity: 0.22 },
      { type: 'dog', top: '78%', left: '5%', size: 46, rot: -18, color: 'var(--color-green-dark)', opacity: 0.26 },
      { type: 'cat', top: '86%', left: '12%', size: 22, rot: -6, color: 'var(--color-brown)', opacity: 0.18 },
      { type: 'dog', top: '76%', left: '95%', size: 54, rot: 22, color: 'var(--color-brown)', opacity: 0.15 },
      { type: 'cat', top: '62%', left: '92%', size: 26, rot: -24, color: 'var(--color-green-dark)', opacity: 0.32 }
    ],
    // Preset 1: Policy & Light-Alt sections
    [
      { type: 'dog', top: '10%', left: '3%', size: 44, rot: 18, color: 'var(--color-green-dark)', opacity: 0.28 },
      { type: 'cat', top: '22%', left: '6%', size: 22, rot: 32, color: 'var(--color-brown)', opacity: 0.18 },
      { type: 'cat', top: '85%', left: '4%', size: 30, rot: -22, color: 'var(--color-brown-light)', opacity: 0.2 },
      { type: 'dog', top: '12%', left: '96%', size: 52, rot: -26, color: 'var(--color-brown)', opacity: 0.15 },
      { type: 'cat', top: '48%', left: '97%', size: 24, rot: 15, color: 'var(--color-green-dark)', opacity: 0.32 },
      { type: 'dog', top: '88%', left: '93%', size: 36, rot: 12, color: 'var(--color-green-dark)', opacity: 0.26 }
    ],
    // Preset 2: Main Content / Resources / Services / Gallery / FAQ / About
    [
      { type: 'dog', top: '7%', left: '4%', size: 56, rot: -20, color: 'var(--color-green-dark)', opacity: 0.24 },
      { type: 'cat', top: '16%', left: '8%', size: 24, rot: -8, color: 'var(--color-brown)', opacity: 0.18 },
      { type: 'cat', top: '42%', left: '3%', size: 20, rot: 24, color: 'var(--color-green-dark)', opacity: 0.3 },
      { type: 'dog', top: '68%', left: '4%', size: 40, rot: 16, color: 'var(--color-brown-light)', opacity: 0.17 },
      { type: 'cat', top: '91%', left: '7%', size: 28, rot: -15, color: 'var(--color-green-dark)', opacity: 0.28 },
      { type: 'cat', top: '9%', left: '94%', size: 26, rot: 22, color: 'var(--color-brown)', opacity: 0.18 },
      { type: 'dog', top: '34%', left: '96%', size: 50, rot: -14, color: 'var(--color-green-dark)', opacity: 0.26 },
      { type: 'cat', top: '62%', left: '95%', size: 22, rot: -30, color: 'var(--color-brown-light)', opacity: 0.2 },
      { type: 'dog', top: '86%', left: '93%', size: 34, rot: 20, color: 'var(--color-brown)', opacity: 0.16 }
    ],
    // Preset 3: Green CTA Banner sections (brown + soft white paws on green!)
    [
      { type: 'dog', top: '15%', left: '4%', size: 48, rot: -24, color: 'var(--color-brown)', opacity: 0.14 },
      { type: 'cat', top: '34%', left: '7%', size: 22, rot: -10, color: '#ffffff', opacity: 0.35 },
      { type: 'cat', top: '82%', left: '5%', size: 28, rot: 18, color: 'var(--color-brown)', opacity: 0.16 },
      { type: 'dog', top: '18%', left: '95%', size: 42, rot: 20, color: '#ffffff', opacity: 0.3 },
      { type: 'cat', top: '52%', left: '97%', size: 20, rot: -18, color: 'var(--color-brown)', opacity: 0.17 },
      { type: 'dog', top: '86%', left: '93%', size: 54, rot: -12, color: 'var(--color-brown)', opacity: 0.13 }
    ]
  ];

  const mainSections = document.querySelectorAll('main > section');
  mainSections.forEach((section, idx) => {
    section.classList.add('has-paw-decor');

    let preset;
    if ((section.classList.contains('cta-section') && !section.classList.contains('cta-section-white'))
      || section.classList.contains('contact-section')
      || section.classList.contains('hero-green')) {
      preset = PAW_PRESETS[3];
    } else if (section.classList.contains('cta-section-white')) {
      preset = PAW_PRESETS[1];
    } else if (section.classList.contains('hero')) {
      preset = PAW_PRESETS[0];
    } else if (section.classList.contains('policy-banner-section')) {
      preset = PAW_PRESETS[1];
    } else {
      preset = PAW_PRESETS[(idx % 2) + 1];
      if (section.classList.contains('resources-section')
        || section.classList.contains('services-section')
        || section.classList.contains('showcase-section')
        || section.classList.contains('faq-section')
        || section.classList.contains('gallery-section')) {
        preset = PAW_PRESETS[2];
      }
    }

    const layer = document.createElement('div');
    layer.className = 'paw-scatter-layer';
    layer.setAttribute('aria-hidden', 'true');

    preset.forEach((p) => {
      const span = document.createElement('span');
      span.className = `paw-print paw-print--${p.type}`;
      span.style.top = p.top;
      span.style.left = p.left;
      span.style.setProperty('--paw-size', `${p.size}px`);
      span.style.setProperty('--paw-rot', `${p.rot}deg`);
      span.style.setProperty('--paw-color', p.color);
      span.style.setProperty('--paw-opacity', String(p.opacity));
      span.innerHTML = p.type === 'cat' ? CAT_PAW_SVG : DOG_PAW_SVG;
      layer.appendChild(span);
    });

    section.prepend(layer);
  });
});
