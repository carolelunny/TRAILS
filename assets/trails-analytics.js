/* Optional, first-party analytics preference for TRAILS. */
(() => {
  'use strict';
  const id = 'G-MR5GHZ3FRG';
  const key = 'trails-analytics-consent-v1';
  let choice = null;
  let started = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const disableKey = 'ga-disable-' + id;
  window[disableKey] = choice !== 'yes';
  function start() {
    if (started) return;
    started = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
  }
  if (choice === 'yes') start();
  function clearAnalyticsCookies() {
    document.cookie.split(';').map(s => s.trim().split('=')[0])
      .filter(name => /^_ga(?:_|$)/.test(name))
      .forEach(name => {
        for (const domain of ['', location.hostname, '.' + location.hostname]) {
          document.cookie = name + '=; Max-Age=0; Path=/' + (domain ? '; Domain=' + domain : '');
        }
      });
  }
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === 'yes') {
      window[disableKey] = false;
      start();
    } else {
      window[disableKey] = true;
      clearAnalyticsCookies();
    }
  }
  function init() {
    const footer = document.querySelector('footer .wrap') || document.querySelector('footer');
    if (!footer) return;
    const settings = document.createElement('button');
    settings.type = 'button';
    settings.textContent = 'Analytics privacy settings';
    settings.style.cssText = 'background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;';
    const line = document.createElement('p');
    line.appendChild(settings);
    footer.appendChild(line);
    const panel = document.createElement('section');
    panel.id = 'trails-analytics-preferences';
    panel.setAttribute('aria-label', 'Optional website analytics');
    panel.hidden = true;
    panel.style.cssText = 'position:fixed;z-index:1000;bottom:16px;right:16px;left:auto;width:380px;max-width:calc(100vw - 32px);box-sizing:border-box;background:#fff;color:#172b3f;border:1px solid #cbd5e1;border-radius:10px;padding:16px;box-shadow:0 4px 18px #0002;font:15px/1.45 system-ui,sans-serif;';
    const heading = document.createElement('strong');
    heading.textContent = 'Optional website analytics';
    const desc = document.createElement('p');
    desc.style.margin = '8px 0 12px';
    desc.append('TRAILS uses Google Analytics, if you agree, to understand website visits and improve its research resources. Analytics may use cookies. Advertising features are disabled. ');
    const privacy = document.createElement('a');
    privacy.href = 'https://policies.google.com/technologies/partner-sites';
    privacy.textContent = 'How Google uses information';
    privacy.style.color = '#14558a';
    desc.appendChild(privacy);
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
    function addButton(label, value) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = label;
      btn.style.cssText = 'flex:1;min-width:125px;padding:9px 12px;border:1px solid #245a76;border-radius:5px;background:#fff;color:#183a50;font:inherit;font-weight:600;cursor:pointer;';
      btn.addEventListener('click', () => {
        save(value);
        panel.hidden = true;
        settings.focus({preventScroll:true});
      });
      actions.appendChild(btn);
      return btn;
    }
    addButton('Allow analytics', 'yes');
    addButton('Decline', 'no');
    panel.append(heading, desc, actions);
    document.body.appendChild(panel);
    settings.setAttribute('aria-controls', panel.id);
    settings.addEventListener('click', () => { panel.hidden = !panel.hidden; });
    if (choice !== 'yes' && choice !== 'no') panel.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
