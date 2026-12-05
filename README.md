# Aziza Rajabova – web sitesi

Astro ile üç dilli (EN / RU / UZ) statik site.

- `src/i18n/ui.ts` – tüm metinler (üç dil). TASLAK: unvan, büro, hizmetler doğrulanacak.
- `src/components/Home.astro` – ana sayfa
- `src/layouts/Base.astro` – ortak <head>, hreflang, renk ve yazı tipleri
- Adresler: `/` (English), `/ru/`, `/uz/`

Komutlar: `npm install`, `npm run dev`, `npm run build` (çıktı `dist/`).
Planlanan hosting: Cloudflare Pages (ücretsiz), alan adı GoDaddy'de kalır, DNS yönlendirilir.
