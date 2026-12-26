# WEAR BERLIN — website

The digital flagship and product showroom for WEAR BERLIN: the collection, Find Us (stores, markets and pop-ups), purchase enquiries by email, retail partnerships, English and German.

- **Framework:** [Astro](https://astro.build), which builds static pages. The visitor's browser runs only the small script for the menu, cookie banner and forms.
- **Hosting:** GitHub Pages (free for public repositories), deployed automatically from this repository by `.github/workflows/deploy.yml`.
- **Content editing:** Sveltia CMS at `/admin/`. Every edit is saved as a commit in this repository.
- **Enquiries:** email buttons that open a message to info@wearberlin.com with the subject filled in, e.g. `WEAR BERLIN — Purchase enquiry: DO NER Ring`.
- **Analytics:** Google Analytics 4, loaded only after the visitor consents.

No database, no server and no paid subscription are required.

---

## Contents

1. [Run it on your computer](#1-run-it-on-your-computer)
2. [Project structure](#2-project-structure)
3. [Deploy to GitHub Pages](#3-deploy-to-github-pages)
4. [Connect wearberlin.com (Porkbun)](#4-connect-wearberlincom-porkbun)
5. [Enquiries](#5-enquiries)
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
cp .env.example .env # optional: fill in the analytics ID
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
    products/  editorial/  logo/  fonts/  uploads/ (new CMS uploads)
  i18n/ui.ts         interface text: buttons, labels, navigation (EN / DE)
  views/             page templates (shared by the English and German routes)
  pages/             routes: English at /, German at /de/
  components/        header, footer, product card, Find Us listings
  layouts/Base.astro page frame, SEO tags, cookie banner
  scripts/main.ts    menu, consent, analytics
  styles/global.css  all styles (colours at the top)
public/
  admin/             the CMS (index.html + config.yml)
  _headers           caching & security headers (used if hosted on Cloudflare)
  robots.txt
brand-assets/        original logo, editorial and product files, unaltered
```

Product names and campaign headlines are never translated.

## 3. Deploy to GitHub Pages

Already set up. Every push to `main` (including every CMS save) runs the **Deploy to GitHub Pages** workflow and publishes the site in about 1–2 minutes. Progress and errors: repository → **Actions**.

One-time settings (done): repository → Settings → Pages → Source: **GitHub Actions**.

Until the custom domain is connected, the site is at `https://galiwantstoknow.github.io/wearberlin/`.

## 4. Connect wearberlin.com (Porkbun)

1. GitHub → repository → **Settings → Pages → Custom domain**: enter `wearberlin.com` → Save.
2. Porkbun → wearberlin.com → **DNS**: delete the default parking records (ALIAS / CNAME on `@` and `*`), then add:
   - four `A` records, host empty (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - one `CNAME` record, host `www`, answer `galiwantstoknow.github.io`
   - Keep any MX / TXT records for email.
3. When GitHub shows the DNS check as successful (minutes to a few hours), tick **Enforce HTTPS**.

The workflow picks up the new address automatically on the next deployment (Actions → Deploy to GitHub Pages → Run workflow).

## 5. Enquiries

There are no web forms. The **Enquire to Buy** button on each product page opens an email to info@wearberlin.com with the product in the subject line (e.g. `WEAR BERLIN — Purchase enquiry: DO NER Ring`). The Contact page, Find Us page, footer and Retail Partnerships page use the same approach, with subjects for general, purchase and stockist enquiries. A web form (e.g. Formspree) can be added later if needed.

## 6. Analytics (Google Analytics 4)

1. Go to [analytics.google.com](https://analytics.google.com) and create a property under a WEAR BERLIN Google account, with a **Web** data stream for `https://wearberlin.com`.
2. Add the measurement ID (`G-…`) as a repository variable: GitHub → Settings → Secrets and variables → Actions → **Variables** → New repository variable → name `PUBLIC_GA4_ID`. Then Actions → Deploy to GitHub Pages → Run workflow. The cookie banner appears only once this is set.
3. Go to **Admin → Events** and mark `enquire_click` and `email_click` as **key events**.
4. Go to **Admin → Custom definitions** and add event-scoped dimensions for `lead_type`, `location_name` and `location_type`.

GA4 loads only after the visitor clicks **Accept**. Visitors can change their choice at any time on the Cookie Settings page.

| What you want to know | Event / report |
|---|---|
| Visitors and traffic sources | Reports → Acquisition (automatic) |
| Instagram and campaign traffic | Acquisition → Traffic acquisition. Use UTM links, e.g. `https://wearberlin.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Most viewed products | `view_item` (with item name, category and price) → Reports → Monetization → Ecommerce purchases → *Items viewed* |
| Purchase enquiries by product | `enquire_click` (with the product) — clicks on Enquire to Buy |
| Retail partnership enquiries | `email_click` with `lead_type = stockist` |
| Other enquiry clicks | `email_click` with `lead_type = general` / `purchase` |
| Clicks on Find in Store | `find_in_store_click` (with the product) |
| Geographic distribution of visitors | Reports → User attributes → Demographic details (country / city, automatic) |
| Stockist page visits | `view_find_us`, or the page `/find-us/` in Pages & screens |
| Clicks on store directions | `get_directions` (with `location_name`, `location_type` = store / event) |
| Clicks to stockist websites / Instagram | Outbound clicks (automatic with Enhanced measurement) |

Analytics only sees visitors who accepted, and counts clicks on email buttons (not sent emails). The emails in the info@wearberlin.com inbox are the complete record.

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

## Ownership

The source code in this repository was commissioned by WEAR BERLIN, and the brand assets in `brand-assets/` and `src/assets/` belong to WEAR BERLIN. Third-party software and its licences are listed in [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md). No passwords, API secrets or credentials are stored in this repository.
