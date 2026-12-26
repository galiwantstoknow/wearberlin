/* ==========================================================================
   WEAR BERLIN — browser behaviour
   Mobile menu, cookie consent, Google Analytics (only after consent),
   event tracking, enquiry forms and the Find Us date filter.
   ========================================================================== */

export {};

const body = document.body;
const GA_ID = body.dataset.gaId || '';
const FORM_ENDPOINT = body.dataset.formspree || '';
const CONSENT_KEY = 'wb-consent';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

/* ---- Storage (never fails: private mode etc.) -------------------------- */

type Consent = { analytics: boolean; date: string };

function readConsent(): Consent | null {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null'); } catch { return null; }
}
function writeConsent(analytics: boolean) {
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics, date: new Date().toISOString() })); } catch { /* ignore */ }
}

/* ---- Mobile menu ------------------------------------------------------- */

const toggle = $<HTMLButtonElement>('.menu-toggle');
const menu = $('#mobile-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) || '');
    document.body.style.overflow = open ? 'hidden' : '';
  });
}

/* ---- Analytics --------------------------------------------------------- */

declare global {
  interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void }
}

let gaLoaded = false;

function loadAnalytics() {
  if (gaLoaded || !GA_ID) return;
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
  // Events recorded before consent on this page view
  queued.splice(0).forEach(([name, params]) => window.gtag!('event', name, params));
}

const queued: [string, Record<string, unknown>][] = [];

/** Send an analytics event. Does nothing without consent. */
function track(name: string, params: Record<string, unknown> = {}) {
  if (!GA_ID) return;
  if (gaLoaded && window.gtag) window.gtag('event', name, params);
  else queued.push([name, params]);
}

function removeAnalyticsCookies() {
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
  document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(n => n.startsWith('_ga')).forEach(name => {
    domains.forEach(d => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`;
    });
  });
}

function applyConsent(analytics: boolean) {
  writeConsent(analytics);
  if (analytics) loadAnalytics();
  else if (gaLoaded) { removeAnalyticsCookies(); location.reload(); }
  else removeAnalyticsCookies();
}

const consent = readConsent();
if (consent?.analytics) loadAnalytics();

/* ---- Cookie banner ----------------------------------------------------- */

const banner = $('.cookie-banner');
if (banner && GA_ID && !consent && !$('#cookie-form')) {
  banner.hidden = false;
  $$<HTMLButtonElement>('[data-consent]', banner).forEach(b => b.addEventListener('click', () => {
    applyConsent(b.dataset.consent === 'accept');
    banner.remove();
  }));
}

/* ---- Cookie settings page ---------------------------------------------- */

const cookieForm = $<HTMLFormElement>('#cookie-form');
if (cookieForm) {
  const box = $<HTMLInputElement>('#consent-analytics', cookieForm)!;
  box.checked = !!consent?.analytics;
  cookieForm.addEventListener('submit', e => {
    e.preventDefault();
    const status = $('#cookie-status')!;
    status.textContent = status.dataset.saved || '';
    applyConsent(box.checked);
  });
}

/* ---- Event tracking ----------------------------------------------------
   Any element with data-track="event_name" (and optional JSON in
   data-track-params) sends an event when clicked. Pages can also declare
   an event on load with <script type="application/json" data-track-view>. */

document.addEventListener('click', e => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el) return;
  let params = {};
  try { params = JSON.parse(el.dataset.trackParams || '{}'); } catch { /* ignore */ }
  track(el.dataset.track!, params);
});

$$('script[data-track-view]').forEach(s => {
  try {
    const { name, params } = JSON.parse(s.textContent || '{}');
    if (name) track(name, params);
  } catch { /* ignore */ }
});

/* ---- Enquiry forms -----------------------------------------------------
   Sent to Formspree, which forwards them to info@wearberlin.com. */

const params = new URLSearchParams(location.search);

$$<HTMLFormElement>('form[data-enquiry]').forEach(form => {
  const loadedAt = Date.now();
  const status = $('.form-status', form)!;
  const btn = $<HTMLButtonElement>('button[type="submit"]', form)!;
  const topic = $<HTMLSelectElement>('[name="topic"]', form);
  const product = $<HTMLSelectElement>('[name="product"]', form);
  const msg = (key: string) => (form.dataset[key] || '');

  // Pre-select from the link, e.g. /contact/?type=purchase&product=ring-do-ner
  if (topic && params.get('type') === 'purchase') topic.value = 'purchase';
  if (product && params.get('product')) {
    const opt = $$<HTMLOptionElement>('option', product).find(o => o.dataset.id === params.get('product'));
    if (opt) { opt.selected = true; if (topic) topic.value = 'purchase'; }
  }

  // Product and country only apply to purchase enquiries
  const purchaseOnly = $$<HTMLInputElement | HTMLSelectElement>('[data-purchase-only]', form);
  const syncTopic = () => {
    const isPurchase = !topic || topic.value === 'purchase';
    purchaseOnly.forEach(f => {
      const field = f.closest<HTMLElement>('.field')!;
      field.hidden = !isPurchase;
      f.disabled = !isPurchase;
      f.required = isPurchase;
    });
  };
  if (topic) { topic.addEventListener('change', syncTopic); syncTopic(); }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const type = topic ? topic.value : form.dataset.enquiry!;
    const done = () => {
      form.reset();
      if (topic) syncTopic();
      status.textContent = msg('success');
    };

    // Spam traps: hidden field filled in, or sent faster than a person can type
    if (data.get('_gotcha') || Date.now() - loadedAt < 3000) { done(); return; }
    if (!FORM_ENDPOINT) { status.textContent = msg('notConfigured'); return; }

    const labels: Record<string, string> = { general: 'General enquiry', purchase: 'Purchase enquiry', stockist: 'Stockist enquiry' };
    const piece = type === 'purchase' ? String(data.get('product') || '') : '';
    data.set('_subject', `WEAR BERLIN — ${labels[type] || 'Enquiry'}${piece ? ': ' + piece : ''}`);
    data.set('enquiry_type', type);
    data.set('language', body.dataset.lang || 'en');
    data.set('page', location.pathname);

    btn.disabled = true;
    status.textContent = msg('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      if (!res.ok) throw new Error(String(res.status));
      track('generate_lead', {
        lead_type: type,
        item_name: piece || undefined,
        delivery_country: type === 'purchase' ? String(data.get('country') || '') : undefined
      });
      done();
    } catch {
      status.textContent = msg('error');
    }
    btn.disabled = false;
  });
});

/* ---- Find Us: hide dates that have passed since the last site update --- */

const today = new Date().toISOString().slice(0, 10);
$$('[data-event-end]').forEach(ev => {
  if ((ev.dataset.eventEnd || '') < today) ev.remove();
});
const eventList = $('[data-event-list]');
if (eventList && !eventList.querySelector('[data-event-end]')) {
  eventList.hidden = true;
  const empty = $('[data-events-empty]');
  if (empty) empty.hidden = false;
}
