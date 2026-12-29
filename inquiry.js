(() => {
  if (window.filterInquiry) return;
  const email = 'inquiry_email_click';
  const whatsapp = 'inquiry_whatsapp_click';
  const paths = ['/', '/custom-tumblers-for-distributors/', '/custom-gift-set-scenarios/', '/custom-tumblers-moq-100/'];
  const titles = ['Logozee | Custom Drinkware & Bulk Corporate Gifts',
    'Custom Tumblers for Promotional Gift Distributors | Logozee',
    'Custom Gift Sets for Conferences, Sports & Teams | Logozee',
    'Custom Logo Tumblers | MOQ 100 per Style | Logozee'];
  const domains = ['google.com', 'www.google.com', 'www.google.com.sg', 'www.google.ae',
    'www.google.com.my', 'www.google.com.sa', 'www.bing.com', 'bing.com', 'linkedin.com',
    'www.linkedin.com', 'lnkd.in', 'instagram.com', 'www.instagram.com', 'l.instagram.com',
    'chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'www.perplexity.ai', 'claude.ai', 'gemini.google.com'];
  const allowed = {
    utm_source: ['outreach', 'partner', 'social', 'google', 'linkedin', 'chatgpt.com', 'chat.openai.com',
      'chatgpt', 'perplexity.ai', 'perplexity', 'claude.ai', 'claude', 'gemini.google.com', 'gemini'],
    utm_medium: ['email', 'organic_social'],
    utm_campaign: ['china_sourcing', 'b2b_gifts_2027q1'],
    utm_content: ['conference_tote_01', 'distributor_box_fit_02', 'sports_towel_03', 'onboarding_04', 'mixed_colour_05']
  };
  function pagePath(path) {
    const clean = path.replace(/\/index\.html$/, '/');
    return paths.find(p => p === clean || p === clean + '/');
  }
  function tags(search) {
    const result = new URLSearchParams();
    const pairs = search.slice(1).split('&');
    const params = new URLSearchParams(search);
    for (const [key, values] of Object.entries(allowed)) {
      const [value, duplicate] = params.getAll(key);
      if (duplicate === undefined && values.includes(value) && pairs.includes(key + '=' + value)) {
        result.set(key, value);
      }
    }
    return result.size ? '?' + result : '';
  }
  function source(raw) {
    if (!raw) return '';
    const ref = new URL(raw, location.origin);
    if (ref.username || ref.password || ref.port || ref.protocol !== 'https:') return '';
    if (['logozee.com', 'www.logozee.com'].includes(ref.hostname)) return pagePath(ref.pathname) || '';
    return domains.includes(ref.hostname) ? ref.origin + '/' : '';
  }
  const website = document.currentScript.dataset.websiteId;
  window.filterInquiry = (type, payload) => {
    try {
      const path = pagePath(location.pathname);
      if (!path || type !== 'event' || payload.website !== website) return false;
      const clean = {website, hostname: location.hostname, url: path + tags(location.search),
        referrer: source(payload.referrer), title: titles[paths.indexOf(path)]};
      if (payload.name !== undefined) {
        if (![email, whatsapp].includes(payload.name)) return false;
        clean.name = payload.name;
      }
      return clean;
    } catch (_) { return false; }
  };
  document.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const a = event.target.closest?.('a[href]');
    if (!a || a.closest('[hidden]') || a.closest('form:invalid')) return;
    const href = a.getAttribute('href');
    const name = /^mailto:/i.test(href) ? email : /^https:\/\/wa\.me\//i.test(href) ? whatsapp : '';
    if (!name) return;
    try { window.umami?.track?.(name)?.catch?.(() => {}); }
    catch (_) { /* Analytics must never block contact. */ }
  });
  if (!['logozee.com', 'www.logozee.com'].includes(location.hostname)) return;
  const sdk = document.createElement('script');
  sdk.dataset.websiteId = website;
  sdk.dataset.beforeSend = 'filterInquiry';
  sdk.crossOrigin = 'anonymous';
  sdk.referrerPolicy = 'no-referrer';
  sdk.integrity = 'sha256-7L2ef8Pe7cIlEl0jfHzEODU0ExOri015Q19mu6NbN8A=';
  sdk.src = 'https://cloud.umami.is/script.js';
  document.head.append(sdk);
})();
