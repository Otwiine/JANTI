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
});
