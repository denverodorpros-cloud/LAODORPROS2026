(() => {
  'use strict';
  // Data-layer hooks only. Configure destinations in Ads/GTM after supplying real IDs.
  const seen = new Set();
  const emit = (event, extra = {}) => {
    try { (window.dataLayer = window.dataLayer || []).push({ event, page_path: location.pathname, ...extra }); } catch {}
  };
  window.addEventListener('la:estimate-success', e => {
    const id = e.detail && e.detail.id;
    if (typeof id !== 'string' || !id || seen.has(id)) return;
    try { if (sessionStorage.getItem('laLeadEvent:' + id)) return; } catch {}
    seen.add(id);
    try { sessionStorage.setItem('laLeadEvent:' + id, '1'); } catch {}
    emit('la_estimate_success');
  });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    const placement = a.closest('.cro-mobile-actions') ? 'mobile_bar' : a.closest('.site-header, .landing-header') ? 'header' : 'page';
    if (href && href.startsWith('tel:')) emit('la_phone_click', { placement });
    if (href === '#estimate') {
      emit('la_estimate_cta_click', { placement });
      const target = document.getElementById('estimate');
      if (target) setTimeout(() => target.focus({ preventScroll: true }), 0);
    }
    // Carry only standard ad/campaign attribution to the existing estimate page.
    if (href && href.startsWith('/odor-removal-los-angeles')) {
      try {
        const destination = new URL(href, location.origin), current = new URL(location.href);
        for (const key of ['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_term','utm_content']) {
          if (current.searchParams.has(key) && !destination.searchParams.has(key)) destination.searchParams.set(key, current.searchParams.get(key));
        }
        a.href = destination.pathname + destination.search + destination.hash;
      } catch {}
    }
  });
  const bar = document.querySelector('.cro-mobile-actions');
  if (!bar) return;
  const formSection = document.getElementById('estimate'), footer = document.querySelector('.site-footer'), chat = document.querySelector('.chat-box');
  const menu = document.querySelector('.nav-links');
  const visible = new Set();
  const update = () => { bar.hidden = visible.size > 0 || Boolean(chat && chat.classList.contains('open')) || Boolean(menu && menu.classList.contains('open')); };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
      update();
    }, { threshold: 0 });
    if (formSection) observer.observe(formSection);
    if (footer) observer.observe(footer);
  }
  document.addEventListener('focusin', e => { if (e.target.closest && e.target.closest('form')) bar.hidden = true; });
  document.addEventListener('focusout', () => setTimeout(update, 0));
  if (menu && 'MutationObserver' in window) new MutationObserver(update).observe(menu, { attributes: true, attributeFilter: ['class'] });
  if (chat && 'MutationObserver' in window) new MutationObserver(update).observe(chat, { attributes: true, attributeFilter: ['class'] });
})();
