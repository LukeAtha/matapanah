# UI Roadmap • Matapanah

Fase khusus visual redesign. Satu task UI per sesi. Tidak mengubah source code pada fase inisialisasi dokumentasi. Semua route, alur checkout/registrasi, state management, dan i18n tetap utuh.

| ID | Tugas |
|----|-------|
| UI-00 | Audit visual eksisting |
| UI-01 | Design system dan tipografi |
| UI-02 | Navigasi global |
| UI-03 | Hero sinematik |
| UI-04 | Kalender race |
| UI-05 | Klasemen kejuaraan |
| UI-06 | Showcase merchandise |
| UI-07 | Footer |
| UI-08 | Daftar event |
| UI-09 | Detail event |
| UI-10 | Pilihan tiket |
| UI-11 | Registrasi balap |
| UI-12 | Halaman ranking |
| UI-13 | Shop dan detail produk |
| UI-14 | Keranjang dan checkout |
| UI-15 | Autentikasi dan akun |
| UI-16 | Dashboard admin |
| UI-17 | Refinement GSAP |
| UI-18 | Refinement mobile |
| UI-19 | Audit visual akhir |

## UI-00 Audit visual eksisting
- Tujuan: Dokumentasi kondisi visual saat ini sebelum redesign (warna, spacing, tipografi, animasi, responsivitas, masalah yang diketahui).
- Scope: Semua halaman publik dan account yang ada; catat gap terhadap `DESIGN_SYSTEM.md`.
- Komponen relevan: `header.tsx`, `hero.tsx`, `button.tsx`, `container.tsx`, semua page di `src/app/[locale]`.
- Kriteria selesai: Daftar elemen yang perlu diubah, elemen yang dipertahankan, dan catatan masalah visual (overlap, clipping, target sentuh <44px).
- Verifikasi: Inspeksi statis kode dan catatan FIX-13/FIX-14 yang belum terverifikasi browser.

## UI-01 Design system dan tipografi
- Tujuan: Terapkan `DESIGN_SYSTEM.md` dan `MOTION.md` sebagai referensi tunggal visual (token, tipografi, grid, prinsip).
- Scope: Dokumentasi token saja; belum mengubah source code komponen.
- Komponen relevan: Tidak ada (dokumentasi hanya).
- Kriteria selesai: Token warna, font stack Anton/Barlow Condensed/Inter/Rajdhani dengan `clamp()`, grid 12/4, spacing 8px, radius minimal terdefinisi.
- Verifikasi: Konsistensi token dengan arahan pemilik; tidak ada warna larangan (ungu/biru, glassmorphism berlebih).

## UI-02 Navigasi global
- Tujuan: Visual ulang header dan menu mobile sesuai desain baru.
- Scope: Wordmark MATAPANAH miring, link Event/Ranking/Shop, pemilih bahasa, akun, tombol Beli Tiket, menu mobile aksesibel.
- Komponen relevan: `src/components/layout/header.tsx`.
- Kriteria selesai: Header hitam dominan dengan accent hijau, tombol ≥44px, Escape menutup menu, aria-label/aria-expanded utuh, i18n tetap.
- Verifikasi: Lint, typecheck, build; inspeksi target sentuh dan navigasi keyboard.

## UI-03 Hero sinematik
- Tujuan: Hero satu event dengan foto aksi kanan, sisi kiri gelap, label disiplin/seri, judul besar dua baris, tanggal lokal, venue, dua aksi.
- Scope: Hero halaman beranda saja; GSAP intro tetap no-preference.
- Komponen relevan: `src/components/home/hero.tsx`.
- Kriteria selesai: Tipografi Anton/Barlow Condensed, aksen diagonal minimal, tombol solid hijau + outline putih, GSAP terurai dengan benar.
- Verifikasi: Build bersih, inspect animasi masuk dan reduced motion.

## UI-04 Kalender race
- Tujuan: Tampilkan tiga event terdekat dengan tanggal besar, disiplin, kota, status.
- Scope: Bagian kalender pada beranda; tidak ada carousel otomatis.
- Komponen relevan: `src/app/[locale]/page.tsx`, `src/app/[locale]/events/page.tsx`.
- Kriteria selesai: Grid responsif, tanggal/lokasi jelas, status terlokalisasi, tanpa sponsor fiktif.
- Verifikasi: Inspeksi layout mobile/desktop dan data event.

## UI-05 Klasemen kejuaraan
- Tujuan: Tiga posisi klasemen untuk satu kompetensi dan kelas.
- Scope: Bagian klasemen pada beranda; data demo sintetis.
- Komponen relevan: `src/app/[locale]/ranking/page.tsx`.
- Kriteria selesai: Judul, posisi 1–3, disiplin, tanpa dashboard-style berlebih.
- Verifikasi: Inspeksi data ranking dan tata letak.

## UI-06 Showcase merchandise
- Tujuh tiga produk dengan kontak EO dan footer.
- Scope: Bagian showcase produk pada beranda.
- Komponen relevan: `src/app/[locale]/shop/page.tsx`, `src/app/[locale]/shop/[slug]/page.tsx`.
- Kriteria selesai: Nama produk, harga IDR locale, stok, ukuran, aksi Tambah ke Keranjang.
- Verifikasi: Inspeksi produk dan tautan detail.

## UI-07 Footer
- Tujuan: Footer sesuai gaya baru, kontak EO, label demo.
- Scope: Footer halaman semua.
- Komponen relevan: `src/components/layout/footer.tsx`.
- Kriteria selesai: Hitam dominan, teks secondary, label "Mode demo • data simulasi".
- Verifikasi: Inspeksi teks dan kontras.

## UI-08 Daftar event
- Tujuan: Halaman /events dengan filter disiplin/kota/status dan reset, empty state.
- Scope: Event listing publik.
- Komponen relevan: `src/app/[locale]/events/page.tsx`.
- Kriteria selesai: Filter via query, multi-filter, reset, empty state terlokalisasi, tanpa dashboard.
- Verifikasi: Lint/typecheck/build; inspeksi filter dan ganti bahasa.

## UI-09 Detail event
- Tujuan: Halaman /events/[slug] dengan judul, tanggal, venue, ketersediaan, aksi tiket/registrasi terpisah.
- Scope: Detail event publik.
- Komponen relevan: `src/app/[locale]/events/[slug]/page.tsx`, `src/app/[locale]/events/[slug]/tickets/page.tsx`, `src/app/[locale]/events/[slug]/register/page.tsx`.
- Kriteria selesai: Informasi event lengkap, status ketersediaan terlokalisasi, tidak arahkan tiket ke registrasi.
- Verifikasi: Inspeksi data event dan tombol aksi.

## UI-10 Pilihan tiket
- Tujuan: Halaman tiket event dengan nama tier, harga, stok, jumlah.
- Scope: Pemilihan tiket penonton.
- Komponen relevan: `src/app/[locale]/events/[slug]/tickets/page.tsx`.
- Kriteria selesai: Nama tier terlokalisasi, format IDR, stok terlihat, aksi jelas.
- Verifikasi: Inspeksi tier dan harga.

## UI-11 Registrasi balap
- Tujuan: Formulir pendaftaran peserta solo/tim dengan validasi terlokalisasi.
- Scope: Form registrasi dan review terpisah dari pembayaran.
- Komponen relevan: `src/app/[locale]/events/[slug]/register/page.tsx`, `src/app/[locale]/checkout/entry/page.tsx`.
- Kriteria selesai: Validasi nama/tim, nomor registrasi, review terpisah dari pembayaran, empty state.
- Verifikasi: Tes domain registration tetap lulus; inspeksi form dan pesan error.

## UI-12 Halaman ranking
- Tujuan: Halaman /ranking dengan judul, deskripsi, disiplin.
- Scope: Halaman klasemen publik.
- Komponen relevan: `src/app/[locale]/ranking/page.tsx`.
- Kriteria selesai: Judul/deskripsi/disiplin terlokalisasi, daftar event klasemen.
- Verifikasi: Inspeksi halaman ranking id/en.

## UI-13 Shop dan detail produk
- Tujuan: Halaman /shop dan /shop/[slug] dengan produk, harga, stok, ukuran.
- Scope: Toko merchandise publik.
- Komponen relevan: `src/app/[locale]/shop/page.tsx`, `src/app/[locale]/shop/[slug]/page.tsx`.
- Kriteria selesai: Nama produk, harga IDR, stok, ukuran, aksi Tambah ke Keranjang.
- Verifikasi: Inspeksi produk dan detail.

## UI-14 Keranjang dan checkout
- Tujuan: Alur tiket, entry, merch dengan ringkasan dan konfirmasi.
- Scope: Halaman checkout dan keranjang simulasi.
- Komponen relevan: `src/app/[locale]/checkout/{ticket,entry,merch}/page.tsx`.
- Kriteria selesai: Ringkasan event/tier/produk, harga total locale, error terlokalisasi, retry, konfirmasi sukses.
- Verifikasi: Tes checkout tetap lulus; inspeksi alur gagal→sukses.

## UI-15 Autentikasi dan akun
- Tujuan: Login simulasi, akun user/admin, tiket/pendaftaran/pesanan, empty state.
- Scope: Halaman /account dan subhalaman.
- Komponen relevan: `src/app/[locale]/account/page.tsx`, `src/app/[locale]/account/{tickets,entries,orders}/page.tsx`.
- Kriteria selesai: Tabel dengan overflow-x-auto, role terlihat, logout, empty state terlokalisasi.
- Verifikasi: Inspeksi tabel dan navigasi akun.

## UI-16 Dashboard admin
- Tujuan: Halaman admin terlokalisasi, navigasi admin, daftar item.
- Scope: /admin/{events,tickets,entries,results,products,orders}.
- Komponen relevan: `src/app/[locale]/admin/layout.tsx`, halaman admin.
- Kriteria selesai: Navigasi admin, judul/deskripsi, status publikasi, harga IDR locale, empty state pesanan.
- Verifikasi: Inspeksi halaman admin id/en setelah login simulasi.

## UI-17 Refinement GSAP
- Tujuan: Selesaikan semua animasi GSAP sesuai `MOTION.md`.
- Scope: Semua client island yang menggunakan GSAP.
- Komponen relevan: `hero.tsx` dan komponen animasi baru.
- Kriteria selesai: Scoped, cleanup, matchMedia no-preference, transform/opacity, tidak ada scroll hijack.
- Verifikasi: Build bersih; inspeksi reduced motion dan cleanup.

## UI-18 Refinement mobile
- Tujuan: Pastikan semua halaman responsif 360px/768px/1440px, target sentuh 44px, tidak ada overflow/clipping.
- Scope: Semua halaman publik dan account.
- Komponen relevan: Semua page dan layout.
- Kriteria selesai: Tidak ada overflow halaman, tabel scroll di container, teks tidak terpotong, mobile nav aksesibel.
- Verifikasi: Inspeksi statis; verifikasi browser tertunda jika alat tidak tersedia.

## UI-19 Audit visual akhir
- Tujuan: Konfirmasi semua task UI-00 s.d. UI-18 selesai dan desain konsisten.
- Scope: Seluruh tampilan frontend.
- Komponen relevan: Semua komponen UI.
- Kriteria selesai: Tidak ada regresi fungsional, desain sesuai `DESIGN_SYSTEM.md`, dokumentasi terupdate.
- Verifikasi: Lint, typecheck, build, npm test; catatan audit akhir.
