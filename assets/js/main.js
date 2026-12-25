/* Ontime Elevators: navigation, year and contact tracking.
   GTM container: GTM-5B3QSL3W; GA4: G-K9WE3PW9JG; Google Ads: AW-18087888773.
   Conversion event measures a website telephone-link click, not an answered call. */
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
  document.querySelectorAll('#current-year').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const location = link.classList.contains('floating-call') ? 'floating' :
      (link.classList.contains('header-phone') ? 'header' :
      (link.classList.contains('footer-phone') ? 'footer' : 'content'));
    if (href.startsWith('tel:')) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_to_call', {
          event_category: 'contact',
          link_text: (link.innerText || 'Phone').trim(),
          link_location: location
        });
        window.gtag('event', 'conversion', {
          send_to: 'AW-18087888773/4X8iCLWw1LEcEIWP_bBD',
          value: 1.0,
          currency: 'INR'
        });
      }
      // Also expose a GTM custom event for container-side reporting.
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event: 'ontime_phone_click', link_location: location});
    } else if (/^https:\/\/wa\.me\//i.test(href)) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', {
          event_category: 'contact',
          link_location: link.classList.contains('floating-whatsapp') ? 'floating' : 'content'
        });
      }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event: 'ontime_whatsapp_click'});
    }
  }, {capture: true});
})();
