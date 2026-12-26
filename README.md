# WEAR BERLIN — website

The digital flagship and product showroom for WEAR BERLIN: the collection, Find Us (stores, markets and pop-ups), direct purchase enquiries, retail partnerships, English and German.

- **Framework:** [Astro](https://astro.build), which builds static pages. The visitor's browser runs only the small script for the menu, cookie banner and forms.
- **Hosting:** Cloudflare Pages (free plan), deployed automatically from this repository.
- **Content editing:** Sveltia CMS at `/admin/`. Every edit is saved as a commit in this repository.
- **Forms:** Formspree, which delivers enquiries to info@wearberlin.com.
- **Analytics:** Google Analytics 4, loaded only after the visitor consents.

No database, no server and no paid subscription are required.

---

## Contents

1. [Run it on your computer](#1-run-it-on-your-computer)
2. [Project structure](#2-project-structure)
3. [Deploy to Cloudflare Pages](#3-deploy-to-cloudflare-pages)
4. [Connect wearberlin.com (Porkbun)](#4-connect-wearberlincom-porkbun)
5. [Enquiry forms (Formspree)](#5-enquiry-forms-formspree)
6. [Analytics (Google Analytics 4)](#6-analytics-google-analytics-4)
7. [Editing content](#7-editing-content)
8. [Adding e-commerce later](#8-adding-e-commerce-later)
9. [Before publication: open items](#9-before-publication-open-items)

Further documentation:
- [docs/CMS.md](docs/CMS.md): content editing guide for the team
- [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md): third-party services, accounts and licences

---

## 1. Run it on your computer

Requires [Node.js](https://nodejs.org) 22.23 or newer (24 LTS recommended).

```sh
npm install          # once
cp .env.example .env # optional: fill in the form endpoint / analytics ID
npm run dev          # http://localhost:4321, reloads as you edit
npm run build        # builds the finished site into dist/
npm run preview      # serves dist/ to check the build
```

## 2. Project structure

```
src/
  content/
    products/        one JSON file per product (name, price, images, …)
    stockists/       one JSON file per store (Find Us)
    events/          one JSON file per market / pop-up (Find Us)
    legal/en|de/     Impressum, Privacy, Shipping Enquiries, Withdrawal (Markdown)
  data/
    editorial.json   the five campaign image placements + crop focus + alt text
    copy.json        page texts (EN / DE)
    specs.json       product specifications per category
    settings.json    contact email, Instagram handle
  assets/            images (optimised automatically at build time)
    products/  editorial/  logo/  uploads/ (new CMS uploads)
  i18n/ui.ts         interface text: buttons, labels, navigation (EN / DE)
  views/             page templates (shared by the English and German routes)
  pages/             routes: English at /, German at /de/
  components/        header, footer, product card, forms, Find Us listings
  layouts/Base.astro page frame, SEO tags, cookie banner
  scripts/main.ts    menu, consent, analytics, forms
  styles/global.css  all styles (colours at the top)
public/
  admin/             the CMS (index.html + config.yml)
  fonts/             Inter, self-hosted (no Google Fonts connection)
  _headers           Cloudflare caching & security headers
  robots.txt
brand-assets/        original logo, editorial and product files, unaltered
```

Product names and campaign headlines are never translated.

## 3. Deploy to Cloudflare Pages

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com), registered to WEAR BERLIN.
2. Go to **Workers & Pages → Create → Pages → Connect to Git**, and choose this GitHub repository.
3. Use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Under **Environment variables**, add the values from `.env.example`. Leave them empty until the services exist.
   - `PUBLIC_FORMSPREE_ENDPOINT`
   - `PUBLIC_GA4_ID`
   - `NODE_VERSION` = `24`
5. Click **Save and Deploy**. The site goes live at `wear-berlin.pages.dev`.

From then on, every change pushed to `main` (including every CMS save) redeploys automatically in about 1–2 minutes. Changing an environment variable needs a redeploy: Deployments → ⋯ → Retry deployment.

## 4. Connect wearberlin.com (Porkbun)

Cloudflare Pages can serve the main domain (`wearberlin.com`, without www) only when Cloudflare manages the domain's DNS. The domain stays registered and paid at Porkbun.

1. In Cloudflare, go to **Add a domain** → `wearberlin.com` → Free plan. Cloudflare copies the existing DNS records.
2. **Check that the email records were copied** (MX, and TXT records for SPF/DKIM) so that info@wearberlin.com keeps working. Add any that are missing.
3. In Porkbun, open **Domain → Authoritative Nameservers**, replace them with the two nameservers Cloudflare shows, and save.
4. Wait until Cloudflare shows the domain as **Active**. This takes minutes, up to 24 hours.
5. In the Pages project, go to **Custom domains → Set up a custom domain**, add `wearberlin.com`, then add `www.wearberlin.com` too.
6. HTTPS is issued automatically. Optionally, redirect `www` to the main domain under **Rules → Redirect Rules**.

## 5. Enquiry forms (Formspree)

All three forms use **one** Formspree form: general enquiry, purchase enquiry (with product and delivery country) and stockist enquiry. Each email's subject line says which type it is, e.g. `WEAR BERLIN — Purchase enquiry: DO NER Ring`.

1. Create a free account at [formspree.io](https://formspree.io) with info@wearberlin.com.
2. Click **New form** and set the email to info@wearberlin.com.
3. Copy the endpoint (`https://formspree.io/f/xxxxxxx`) into the `PUBLIC_FORMSPREE_ENDPOINT` variable on Cloudflare, then redeploy.
4. Send a test enquiry from the live site and confirm it arrives.

**Spam protection:**
- A hidden honeypot field.
- A minimum time before a form can be sent.
- Formspree's own spam filtering.

The free plan includes 50 submissions a month. Upgrade only if you need more.

When accessed from a product page (**Enquire to Buy**), the contact form opens as a purchase enquiry with that product already selected: `/contact/?type=purchase&product=ring-do-ner`.

## 6. Analytics (Google Analytics 4)

1. Go to [analytics.google.com](https://analytics.google.com) and create a property under a WEAR BERLIN Google account, with a **Web** data stream for `https://wearberlin.com`.
2. Copy the measurement ID (`G-…`) into `PUBLIC_GA4_ID` on Cloudflare, then redeploy. The cookie banner appears only once this is set.
3. Go to **Admin → Events** and mark `generate_lead` as a **key event**.
4. Go to **Admin → Custom definitions** and add event-scoped dimensions for `lead_type`, `location_name`, `location_type` and `delivery_country`.

GA4 loads only after the visitor clicks **Accept**. Visitors can change their choice at any time on the Cookie Settings page.

| What you want to know | Event / report |
|---|---|
| Visitors and traffic sources | Reports → Acquisition (automatic) |
| Instagram and campaign traffic | Acquisition → Traffic acquisition. Use UTM links, e.g. `https://wearberlin.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Most viewed products | `view_item` (with item name, category and price) → Reports → Monetization → Ecommerce purchases → *Items viewed* |
| Product purchase enquiries | `generate_lead` with `lead_type = purchase` (and `item_name`) |
| Retail partnership enquiries | `generate_lead` with `lead_type = stockist` |
| General enquiries | `generate_lead` with `lead_type = general` |
| Clicks on Enquire to Buy / Find in Store | `enquire_click`, `find_in_store_click` (with the product) |
| Stockist page visits | `view_find_us`, or the page `/find-us/` in Pages & screens |
| Clicks on store directions | `get_directions` (with `location_name`, `location_type` = store / event) |
| Clicks to stockist websites / Instagram | Outbound clicks (automatic with Enhanced measurement) |

Analytics only sees visitors who accepted. The enquiry emails themselves are the complete record.

## 7. Editing content

The team edits content at **wearberlin.com/admin/**. See [docs/CMS.md](docs/CMS.md). The CMS covers:

- products, prices, images, featured products
- stores, markets and pop-ups
- the five editorial images, with crop focus
- page texts in EN and DE
- product specifications
- Impressum, Privacy, Shipping Enquiries and Withdrawal pages
- contact email and Instagram handle

Interface labels (buttons, navigation) are in `src/i18n/ui.ts` and can be edited directly on GitHub.

## 8. Adding e-commerce later

The catalogue is already structured for a shop. Every product has a SKU, a price and a stable ID. To add online checkout later, for example with Shopify:

- create the products in Shopify with the same SKUs
- add a `shopifyVariantId` field to the product files
- replace the **Enquire to Buy** button in `src/views/Product.astro` with an add-to-bag button that hands over to Shopify's hosted checkout. Shopify handles payments, stock and orders.

The rest of the site stays as it is. An earlier prototype of exactly this integration (bag plus Shopify Storefront API checkout) exists in the previous static version of the site and can be reused.

## 9. Before publication: open items

- [ ] Impressum: operator details (name, legal form, address, phone, tax IDs). **Remove the "concept" notice.**
- [ ] Privacy Policy: complete the placeholders; legal review.
- [ ] Withdrawal notice for direct email sales: check against the current official model text; add the return address.
- [ ] Product safety (GPSR): manufacturer / responsible person and safety information (product pages say "To be confirmed").
- [ ] Specifications and prices: confirm after final sample approval.
- [ ] VAT: product pages say "Retail price incl. VAT". Change `product.taxNote` in `src/i18n/ui.ts` if you are a Kleinunternehmer.
- [ ] Instagram handle (CMS → Site settings → Contact & social).
- [ ] Stores and events: add in the CMS as they are confirmed. Until then, Find Us shows the "Coming soon" text.
- [ ] Proofread the German text.
- [ ] Set `repo:` in `public/admin/config.yml` to the real GitHub repository.

## Ownership

The source code in this repository was commissioned by WEAR BERLIN, and the brand assets in `brand-assets/` and `src/assets/` belong to WEAR BERLIN. Third-party software and its licences are listed in [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md). No passwords, API secrets or credentials are stored in this repository.
