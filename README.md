# Aziza Rajabova – web sitesi

Astro ile üç dilli (EN / RU / UZ) statik site.

- `src/i18n/ui.ts` – tüm metinler (üç dil). TASLAK: unvan, büro, hizmetler doğrulanacak.
- `src/components/Home.astro` – ana sayfa
- `src/layouts/Base.astro` – ortak <head>, hreflang, renk ve yazı tipleri
- Adresler: `/` (English), `/ru/`, `/uz/`

Komutlar: `npm install`, `npm run dev`, `npm run build` (çıktı `dist/`).
Hosting: Cloudflare Pages (aziza-rajabova-site.pages.dev). Build: `npm run build`, çıktı: `dist`. Alan adı GoDaddy'de, DNS Cloudflare'e yönlendirilecek.
