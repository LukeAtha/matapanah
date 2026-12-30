# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Penonton:** mencari jadwal event balap, memantau ketersediaan tiket, dan membeli tiket penonton serta merchandise resmi (pengambilan di venue).
- **Pembalap & Tim (Peserta):** mendaftar pada kelas balap (mode solo atau tim), memantau status tinjauan admin EO, dan melihat klasemen kejuaraan.
- **Admin EO:** mengelola visibilitas event, meninjau pendaftaran peserta, memantau kapasitas tiket/kelas, hasil/klasemen, produk, dan pesanan demo.
- **Pengunjung anonim:** bebas melihat seluruh informasi publik (beranda, daftar/detail event, klasemen, shop) sebelum login simulasi saat mengirim transaksi.

## Product Purpose
Matapanah adalah platform Event Organizer (EO) untuk berbagai disiplin balapan (Road Race, Drag Bike, Motocross, dan lainnya) yang menyatukan informasi event, penjualan tiket penonton, pendaftaran peserta, klasemen kejuaraan, dan toko merchandise dalam satu pengalaman web dwibahasa (`id` dan `en`). Pada tahap prototipe frontend ini, keberhasilan berarti seluruh alur publik, transaksi simulasi, persistensi lokal, dan panel admin berjalan konsisten tanpa data resmi rekaan atau kebocoran data sensitif.

## Positioning
Platform terpadu multi-disiplin balap dalam satu atap — menggabungkan jadwal event, pembelian tiket penonton, alur pendaftaran peserta (solo/tim dengan pemisahan status pembayaran dan tinjauan admin), klasemen, serta merchandise pickup di venue secara dwibahasa (`id`/`en`).

## Operating Context
- **Konteks penggunaan:** Web responsif (mobile 360px, tablet 768px, desktop 1440px) dengan navigasi cepat ke jadwal event, tiket, pendaftaran kelas, akun demo, dan panel admin terpisah.
- **Zona waktu & mata uang:** Zona waktu mengikuti masing-masing event; seluruh harga dalam IDR terlokalisasi (`id-ID` / `en-ID`).
- **Siklus transaksi simulasi:** Login demo (`user` / `admin`) di sisi klien, penyimpanan lokal berversi (`mp_demo_v2` di `localStorage`) dengan deduplikasi transaksi dan fitur reset data demo.

## Capabilities and Constraints
- **Kapabilitas terkonfirmasi:** Routing App Router dwibahasa (`/id`, `/en`, default `id`), filter event (disiplin, kota, status siklus hidup), checkout tiket/entry/merchandise simulasi dengan revalidasi kapasitas, halaman akun (`tickets`, `entries`, `orders`), dan layout admin terpisah.
- **Batasan tahap saat ini (out of scope):** Live timing, QR valid untuk masuk venue, verifikasi dokumen nyata, pembayaran riil, autentikasi server, pengiriman fisik, dan deployment produksi.
- **Keputusan terbuka (undecided):**
  - Pilihan backend dan gateway pembayaran riil belum ditentukan.
  - Aturan pertandingan, biaya resmi, jadwal final, stok, klasemen resmi, serta foto asli event/merchandise menunggu konfirmasi dan aset dari pemilik sebelum produksi.

## Brand Commitments
- **Nama & identitas:** MATAPANAH (platform EO motorsport multi-disiplin).
- **Aset resmi:** Logo [logo matapanah.png](public/logo%20matapanah.png).
- **Suara & bahasa:** Dwibahasa (`id` dan `en`) melalui `next-intl` tanpa teks hardcode; seluruh data contoh diberi label demo/simulasi secara jujur.
- **Rujukan susunan informasi:** Mengacu pada susunan informasi olahraga bergaya BYON dengan karya dan aset orisinal.

## Evidence on Hand
- **Implementasi web aktif:** Aplikasi Next.js App Router (`src/app/[locale]/**`) dengan 37 rute terkompilasi dan 37 unit test domain (`src/domain/*.test.ts`).
- **Dokumentasi keputusan & status:** `docs/DECISIONS.md`, `docs/DOMAIN.md`, `docs/DESIGN_SYSTEM.md`, `docs/STATE.md`, `docs/UI_STATE.md`.
- **Aset visual:** `public/logo matapanah.png`.
- **Ketiadaan aset (jangan dibuat-buat):** Foto fotografi aksi balap asli, foto produk merchandise asli, serta testimoni/data kejuaraan resmi belum tersedia di repositori.

## Product Principles
1. **Satu atap multi-disiplin:** Satukan penonton dan peserta lintas disiplin balap tanpa memecah pengalaman ke banyak situs.
2. **Transparansi status & simulasi:** Pisahkan status publikasi dari siklus hidup event, serta pisahkan status pembayaran dari tinjauan admin; tandai data demo dengan jelas.
3. **Akses publik terbuka, aksi tervalidasi:** Informasi publik bebas diakses anonim; validasi ketersediaan, kapasitas, dan duplikasi dijalankan sebelum transaksi dikonfirmasi.
4. **Dwibahasa setara:** Seluruh alur, label status, dan pesan validasi konsisten antara `id` dan `en`.

## Accessibility & Inclusion
- Target sentuh minimum `44x44px` pada kontrol interaktif desktop dan mobile.
- Dukungan navigasi keyboard (`Escape` menutup menu mobile, `:focus-visible`, tautan *skip-to-content*, satu landmark `<main>` per halaman).
- Menghormati `prefers-reduced-motion` (animasi GSAP hanya berjalan saat `no-preference`).
