# UI State • Matapanah

NEXT_UI = END
STATUS = COMPLETE
COMPLETED = UI-00, UI-01, UI-02, UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, UI-09, UI-10, UI-11, UI-12, UI-13, UI-14, UI-15, UI-16, UI-17, UI-18, UI-19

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

Hasil UI-04 (kalender race & logo header, implementasi):
- src/components/layout/header.tsx: mengganti wordmark teks dengan `next/image` `/logo%20matapanah.png` (`min-h-[44px]`, HTTP 200, tidak tumpang tindih di 360px/1440px).
- src/app/[locale]/page.tsx: kalender race menampilkan 3 event terdekat dalam grid responsif (`md:grid-cols-3`) dengan tanggal tabular Rajdhani besar, bulan, disiplin, judul Barlow Condensed, kota + waktu lokal, dan badge status siklus hidup (`getEventLifecycle`) terlokalisasi id/en; tanpa carousel otomatis atau sponsor fiktif.
- Verifikasi: `npm run lint` 0 error (1 warning pra-existing), `npm run typecheck` bersih, `npm test` 37 pass, `npm run build` 37 rute compiled, browser dev `/id` (360/1440 px) & `/en` (1440 px) HTTP 200, 0 overflow, 0 console error.

Hasil UI-05 s.d. UI-19 (redesign menyeluruh & audit akhir, implementasi):
- UI-05 & UI-06 (`src/data/standings.ts`, `src/app/[locale]/page.tsx`, `messages/{id,en}.json`): beranda menampilkan bagian Klasemen Kejuaraan (Demo) posisi #1–#3 dan Showcase Merchandise (3 produk dengan harga IDR, stok, ukuran, tombol Lihat Detail).
- UI-07 (`src/components/layout/footer.tsx`): footer `#050505` border `#292929`, teks `#A1A1AA`, kontak demo EO dan label `Mode demo • data simulasi` terlokalisasi.
- UI-08 s.d. UI-18 (`src/app/[locale]/**`, `src/features/account/demo-provider.tsx`, `src/app/[locale]/ranking/page.tsx`, `src/app/[locale]/shop/page.tsx`, `src/app/[locale]/checkout/merch/page.tsx`): token warna diselaraskan ke `DESIGN_SYSTEM.md` (`#292929`, `#A1A1AA`, `#161616`, `#F5F5F5`), tampilan klasemen #1–#3 di `/ranking`, kartu produk di `/shop`, warning lint `merch/page.tsx` dibersihkan, GSAP tetap scoped matchMedia no-preference di `hero.tsx`, responsif & target sentuh 44px terjaga.
- UI-19 (audit akhir): `npm run lint` 0 error & 0 warning, `npm run typecheck` bersih, `npm test` 37 pass, `npm run build` 37 rute compiled tanpa warning. Browser dev `/id` (360/1440 px), `/en` (1440 px), `/id/ranking` (360/1440 px), `/id/shop` (360/1440 px) HTTP 200, 0 horizontal overflow, 0 console error.

Catatan terpisah (bukan tugas UI):
- FIX-13 dan FIX-14 selesai (`DONE` di `docs/STATE.md` dan `docs/FIXES.md`).
- STATE.md asli: NEXT = END, tidak diubah oleh fase UI ini.
