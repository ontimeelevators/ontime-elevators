/* Ontime Elevators: navigation and single-source contact event tracking. */
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }
  document.querySelectorAll('#current-year').forEach(el => { el.textContent = String(new Date().getFullYear()); });

  // One delegated handler: each user click produces at most one GA4 event
  // and (for telephone links) one Google Ads website click conversion.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_to_call', {
          event_category: 'contact',
          link_text: (link.innerText || 'Phone').trim(),
          link_location: link.classList.contains('floating-call') ? 'floating' : (link.classList.contains('header-phone') ? 'header' : (link.classList.contains('footer-phone') ? 'footer' : 'content'))
        });
        // Google Ads action measures a phone-link click, not a connected call.
        window.gtag('event', 'conversion', {
          send_to: 'AW-18087888773/13CcCI7f78cdE1WP_bBD',
          value: 1.0,
          currency: 'INR'
        });
      }
    } else if (/^https:\/\/wa\.me\//i.test(href)) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', {
          event_category: 'contact',
          link_location: link.classList.contains('floating-whatsapp') ? 'floating' : 'content'
        });
      }
    }
  }, { capture: true });
})();
