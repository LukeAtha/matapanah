# UI State • Matapanah

NEXT_UI = UI-04
STATUS = READY
COMPLETED = UI-00, UI-01, UI-02, UI-03

Fase: UI/UX REDESIGN PHASE.
Satu task UI per sesi.

Hasil UI-00 (audit visual eksisting, read-only):
- Token warna eksisting sebagian berbeda dari DESIGN_SYSTEM.md.
- Tipografi masih pakai Geist sans default Tailwind; belum ada Anton/Barlow Condensed/Inter/Rajdhani dan belum pakai clamp().
- Grid dan spasi belum eksplisit 12/4 kolom dan ritme 8px.
- Target sentuh 44px sudah pada tombol utama; tautan mobile telah diperbaiki di FIX-13.
- GSAP hanya di Hero, no-preference, scoped dan cleanup sudah benar.
- i18n next-intl id/en utuh.
- Verifikasi browser 360/768/1440 px belum dilakukan (alat browser terbatas).

Hasil UI-01 (design system dan tipografi, dokumentasi):
- DESIGN_SYSTEM.md lengkap: token warna, skala clamp(), line height, grid, spasi, radius minimal.

Hasil UI-02 (navigasi global, implementasi):
- src/app/globals.css: tambah CSS custom properties design system dan font stacks.
- src/components/layout/header.tsx: border #292929, surface mobile #161616, text primary #F5F5F5, text secondary #A1A1AA, wordmark MATAPANAH italic uppercase, tombol ≥44px, Escape menutup menu, aria-label/aria-expanded utuh, i18n preserved.
- Verifikasi: lint 0 error (1 warning pra-existing), npm test 37 pass/0 fail, typecheck bersih, build compiled.

Hasil UI-03 (hero sinematik, implementasi):
- src/components/home/hero.tsx: font Anton (hero), Barlow Condensed (heading), Inter (body) dengan clamp(); token warna design system (#050505 bg, #161616 surface, #292929 border, #39FF14 accent, #F5F5F5 text primary, #A1A1AA text secondary); aksen diagonal minimal; GSAP scoped matchMedia no-preference dengan cleanup; transform/opacity animasi; tombol ≥44px; i18n preserved.
- Verifikasi: lint 0 error, npm test 37 pass/0 fail, typecheck bersih, build compiled.

Catatan terpisah (bukan tugas UI):
- FIX-13 verifikasi browser 360/768/1440 px tertunda.
- FIX-14 verifikasi browser dan alur dedup setelah reload tertunda.
- STATE.md asli: NEXT = END, tidak diubah oleh fase UI ini.
