# Third-party services, accounts and licences

## Accounts (all registered to WEAR BERLIN)

| Service | Purpose | Plan / cost | Where it is configured |
|---|---|---|---|
| Porkbun | Domain registration (wearberlin.com) | ~€10–15 / year (existing) | Nameservers point to Cloudflare |
| GitHub | Private source code repository; CMS sign-in | Free | — |
| Cloudflare | Hosting (Pages), DNS, HTTPS | Free | Pages project settings, environment variables |
| Formspree | Delivers enquiry forms to info@wearberlin.com | Free (50 submissions/month) | `PUBLIC_FORMSPREE_ENDPOINT` |
| Google Analytics 4 | Visitor statistics, consent-based | Free | `PUBLIC_GA4_ID` |

Agency or developer access should be granted separately (as a collaborator or member) and removed after handover.

No secrets are stored in the code. The two environment variables are public identifiers: they appear in the page, which is how these services work. They are kept out of the code so they can be changed without editing files.

## Software and licences

| Component | Licence | Notes |
|---|---|---|
| [Astro](https://github.com/withastro/astro) | MIT | Site framework (build time only) |
| [@astrojs/sitemap](https://github.com/withastro/astro/tree/main/packages/integrations/sitemap) | MIT | Generates sitemap-index.xml |
| [sharp](https://github.com/lovell/sharp) | Apache-2.0 | Image optimisation at build time (installed with Astro) |
| [Sveltia CMS](https://github.com/sveltia/sveltia-cms) | MIT | Content editor at /admin/, loaded from unpkg.com |
| [Inter](https://github.com/rsms/inter) typeface | SIL Open Font License 1.1 | Self-hosted in public/fonts (files from @fontsource/inter) |

Full dependency licences: `npm ls --all` lists everything installed; each package's licence is in `node_modules/<package>/LICENSE`.

## Data flows (for the privacy policy)

- **Cloudflare:** serves the website; processes IP addresses and request data in server logs.
- **Formspree:** receives what visitors type into the enquiry forms and forwards it by email.
- **Google Analytics 4:** loaded only after consent; receives page views and the events listed in README §6.
- **Google Maps:** links only (no embedded map). Data flows only when a visitor clicks **Directions**.
- **unpkg.com:** serves the CMS script, on `/admin/` only (team members, not visitors).
- **Fonts:** self-hosted; no third-party connection.
