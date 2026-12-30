/* Ontime Elevators: navigation, year, and enhanced contact/conversion tracking.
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

  window.dataLayer = window.dataLayer || [];
  const serviceSlug = window.location.pathname.replace(/^\/|\/$/g, '') || 'home';

  // Push page context event for GTM/GA4 reporting
  window.dataLayer.push({
    event: 'ontime_page_view',
    service_slug: serviceSlug
  });

  // Track 90% scroll depth once per page load
  let scrolled90 = false;
  window.addEventListener('scroll', () => {
    if (scrolled90) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && (window.scrollY / docHeight) >= 0.9) {
      scrolled90 = true;
      window.dataLayer.push({ event: 'ontime_scroll_90', service_slug: serviceSlug });
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'scroll_90', { event_category: 'engagement', service_slug: serviceSlug });
      }
    }
  }, { passive: true });

  // Track click-to-call and WhatsApp clicks (preserving floating buttons & existing Ads conversion)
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
          link_location: location,
          service_slug: serviceSlug
        });
        window.gtag('event', 'conversion', {
          send_to: 'AW-18087888773/4X8iCLWw1LEcEIWP_bBD',
          value: 1.0,
          currency: 'INR'
        });
      }
      window.dataLayer.push({
        event: 'ontime_phone_click',
        link_location: location,
        service_slug: serviceSlug
      });
    } else if (/^https:\/\/wa\.me\//i.test(href)) {
      const waLoc = link.classList.contains('floating-whatsapp') ? 'floating' : 'content';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', {
          event_category: 'contact',
          link_location: waLoc,
          service_slug: serviceSlug
        });
      }
      window.dataLayer.push({
        event: 'ontime_whatsapp_click',
        link_location: waLoc,
        service_slug: serviceSlug
      });
    }
  }, { capture: true });

  // Track form submissions if a form exists on the page
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', () => {
      window.dataLayer.push({ event: 'ontime_form_submit', service_slug: serviceSlug });
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', { event_category: 'contact', service_slug: serviceSlug });
      }
    });
  });
})();
