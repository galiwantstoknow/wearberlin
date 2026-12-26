/* Shared helpers: language, links, prices, images and content lookups. */
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { ui, type Lang, type UIKey } from '../i18n/ui';
import settings from '../data/settings.json';
import copyData from '../data/copy.json';
import specsData from '../data/specs.json';

export type { Lang };
export type Product = CollectionEntry<'products'>;

export const site = settings;

export function t(lang: Lang, key: UIKey, vars?: Record<string, string>) {
  let s: string = ui[lang][key] ?? ui.en[key];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

export const copy = (lang: Lang) => copyData[lang];

/** mailto: link to the contact address with a ready-made subject line. */
export function mailto(subject?: string) {
  return `mailto:${site.email}` + (subject ? `?subject=${encodeURIComponent(subject)}` : '');
}

/** Email subjects for the enquiry buttons, in the visitor's language. */
export function enquirySubject(lang: Lang, kind: 'general' | 'purchase' | 'stockist', piece?: string) {
  const label = t(lang, kind === 'purchase' ? 'mail.purchase' : kind === 'stockist' ? 'mail.stockist' : 'mail.general');
  return `WEAR BERLIN — ${label}${piece ? ': ' + piece : ''}`;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Language-neutral path ('/rings/do-ner/') → link for that language. */
export function href(lang: Lang, path: string) {
  const p = path.startsWith('/') ? path : '/' + path;
  const [base, rest] = p.split(/(?=[?#])/);
  const withSlash = base.endsWith('/') ? base : base + '/';
  return BASE + (lang === 'de' ? '/de' + withSlash : withSlash) + (rest ?? '');
}

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');

export function price(lang: Lang, n: number) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency', currency: site.currency,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2
  }).format(n);
}

/* ---- Images ------------------------------------------------------------
   Content files store image paths like '/src/assets/products/x.jpg' (that is
   what the CMS writes). They are resolved here so Astro can optimise them. */
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', { eager: true }
);

export function img(path: string): ImageMetadata;
export function img(path: string | undefined): ImageMetadata | undefined;
export function img(path: string | undefined) {
  if (!path) return undefined;
  const key = path.startsWith('/') ? path : '/' + path;
  const found = images[key];
  if (!found) throw new Error(`Image not found: ${path} (images must be inside src/assets/)`);
  return found.default;
}

/* ---- Products ---------------------------------------------------------- */

export async function getProducts(category?: 'rings' | 'earrings') {
  const all = await getCollection('products', p => p.data.published);
  return all
    .filter(p => !category || p.data.category === category)
    .sort((a, b) => (a.data.category === b.data.category ? 0 : a.data.category === 'rings' ? -1 : 1)
      || a.data.order - b.data.order);
}

export const productPath = (p: Product) => `/${p.data.category}/${p.data.handle}/`;
export const catLabel = (lang: Lang, p: Product) => t(lang, p.data.category === 'rings' ? 'cat.ring' : 'cat.earring');

export function specs(lang: Lang, p: Product) {
  return specsData[p.data.category].map(s => ({
    label: lang === 'de' ? s.label_de : s.label_en,
    value: lang === 'de' ? s.value_de : s.value_en
  }));
}
