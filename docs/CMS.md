# Editing the website (CMS guide)

The content editor is at **https://wearberlin.com/admin/** (Sveltia CMS).

Every time you save, the change is committed to the GitHub repository and Cloudflare Pages rebuilds the site. Changes are live after about **1–2 minutes**.

## Signing in

The CMS signs in with **GitHub**. Each team member needs a GitHub account with write access to the repository (GitHub → repository → Settings → Collaborators).

**Option A: access token (no setup)**
1. GitHub → Settings → Developer settings → **Personal access tokens → Fine-grained tokens → Generate new token**.
2. Repository access: only the `wear-berlin` repository.
3. Permissions: **Contents: Read and write**.
4. Open `/admin/`, choose **Sign in with Token** and paste the token. Keep it private. It works like a password.

**Option B: "Sign in with GitHub" button (one-time setup, free)**
1. Deploy the free [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) worker to your Cloudflare account, following its README.
2. Create a GitHub OAuth app, as described in the same README.
3. Put the worker URL in `public/admin/config.yml` as `base_url`.

## What you can edit

### Products
Add, edit, hide or reorder products.
- **Product name:** exactly as on the piece, e.g. `DO NER`.
- **Web address name:** lower case with dashes, e.g. `do-ner`. This becomes `/rings/do-ner/`. Don't change it after launch, because links to the old address would break.
- **Product render:** the product on light grey, square. Shown whole, never cropped.
- **On-model photos:** the first one appears when hovering over the product in the grid. All of them appear on the product page.
- **Editorial photos:** optional campaign images, shown at the end of the product page gallery.
- **Featured:** tick up to 4 products for the homepage's Featured Collection.
- **Visible on the website:** untick to hide a product without deleting it.

Upload images at their original quality. The site creates smaller, faster versions automatically, and the original files are never changed.

### Find Us — Stores
One entry per store: name, neighbourhood, address, opening hours (English and German), photo, website, Instagram and order.

**Directions** links are created automatically from the address. Paste a Google Maps link only if the automatic one points to the wrong place.

While no stores or events are visible, Find Us shows the "Coming soon to selected locations…" text instead.

### Find Us — Markets & pop-ups
One entry per event: name, type, first and last day, venue, address and opening hours.

Events disappear from the website automatically after their last day. You don't need to delete them.

### Information & legal pages
Impressum, Privacy Policy, Shipping Enquiries and Right of Withdrawal, each in English and German. Write in the text editor; headings, lists and links all work.

### Site settings & texts
- **Editorial images:** the five campaign placements (hero left and right, wide image, campaign pair). To replace a picture, upload a new one. **Crop focus** moves the visible part, e.g. `50% 30%` shows more of the top. Always fill in both image descriptions; screen readers and Google use them.
- **Page texts:** homepage headline, brand statement, Find Us texts, About texts and Retail Partnership texts, in English and German.
- **Product specifications:** the specification lines shown on every ring and earring page.
- **Contact & social:** contact email and Instagram handle. Instagram links appear across the site once the handle is filled in.

## What is edited outside the CMS

- Button labels and navigation (`src/i18n/ui.ts`). Edit them on github.com (pencil icon), and keep the English and German lists matching.
- Colours and layout (`src/styles/global.css`).

## If something goes wrong

- GitHub keeps every version, so any change can be undone: repository → History → Revert.
- If a build fails (for example because of an image in the wrong folder), the previous version stays online. Cloudflare Pages → Deployments shows the error message.
