# Design System • Matapanah

## Identitas
MATAPANAH adalah platform event motorsport premium yang mendukung banyak disiplin balapan. Gaya visual: cinematic motorsport, tipografi editorial agresif, olahraga hiburan premium, fotografi kontras tinggi, hitam dan hijau elektrik, layout bold dan imersif.

## Token warna
| Token | Nilai | Penggunaan |
|-------|-------|------------|
| `--bg` | `#050505` | Background utama halaman |
| `--bg-secondary` | `#0D0D0D` | Background sekunder / panel |
| `--surface` | `#161616` | Kartu, elemen mengambang |
| `--border` | `#292929` | Garis pemisah |
| `--accent` | `#39FF14` | Aksi utama, tombol solid, indikator aktif |
| `--accent-hover` | `#25CC00` | State hover accent |
| `--text-primary` | `#F5F5F5` | Teks utama |
| `--text-secondary` | `#A1A1AA` | Teks redux, label, caption |

Catatan: token ini adalah arahan visual redesign fase baru. Token lama di `globals.css` dan `UX.md` tetap ada dan tidak diganti source code pada fase dokumentasi ini.

## Tipografi
| Jenis | Font | Fallback | Catatan |
|-------|------|----------|---------|
| Hero | `Anton` | `Impact, Charcoal, sans-serif` | Judul besar, uppercase |
| Heading | `Barlow Condensed` | `Arial Narrow, sans-serif` | Heading halaman, italic uppercase |
| Body | `Inter` | `system-ui, -apple-system, sans-serif` | Teks paragraf, antarmuka |
| Numeric | `Rajdhani` | `system-ui, -apple-system, sans-serif` | Angka tabular, harga, nomor |

Skala tipografi responsif pakai `clamp()`. Semua font diimpor sebagai font stack dengan fallback sistem; tidak ada dependensi jaringan build baru pada fase ini.

Skala `clamp()`:
| Elemen | Font | clamp() | Contoh |
|--------|------|---------|--------|
| Hero | Anton | `clamp(2.5rem, 8vw, 5rem)` | Judul besar dua baris |
| Heading | Barlow Condensed | `clamp(1.5rem, 4vw, 3rem)` | Judul halaman, italic uppercase |
| Body | Inter | `clamp(1rem, 2vw, 1.125rem)` | Teks paragraf, antarmuka |
| Numeric | Rajdhani | `clamp(1rem, 2vw, 1.25rem)` | Angka tabular, harga, nomor |

Line height: hero `1.1`, heading `1.2`, body `1.6`, numeric `1.2`.

## Spasi dan grid
- Dasar ritme: `8px` (padding/margin/gap kelipatan 8).
- Kontainer: `1280px`, gutter `16px` (mobile), `24px` (tablet), `48px` (desktop).
- Grid desktop: 12 kolom.
- Grid mobile: 4 kolom.
- Border radius: minimal (tombol/kovid `rounded`, tidak ada kartu bulat berlebih).

## Prinsip desain
- Fotografik penuh lebar, sinematik.
- Hierarki editorial yang kuat.
- Aksen diagonal bermotif balapan.
- Radius minimal, ruang negatif generous.
- Kontras warna yang mudah diakses.
- Target sentuh minimum `44px`.
- Tanpa kartu bulat berlebihan, tanpa gradient berlebihan, tanpa ungu/biru, tanpa glassmorphism berlebih, tanpa neon glow berlebih, tanpa ikon emoji, tanpa elemen dekoratif acak, tanpa dashboard-style pada halaman publik.

## Komponen yang terpadu redesign
Header (wordmark, navigasi, bahasa, akun, beli tiket, menu mobile), Hero (label, judul dua baris, tanggal, venue, dua aksi), Kalender race, Klasemen, Showcase merch, Footer, Event listing, Event detail, Pilihan tiket, Formulir registrasi balap, Ranking, Shop & detail produk, Keranjang & checkout, Autentikasi & akun, Admin dashboard.

## Aturan i18n dan bisnis yang harus tetap
- Semua copy via `next-intl` (id/en), tidak ada hardcode.
- Route App Router dan locale (`/id`, `/en`) tidak berubah.
- Alur checkout, registrasi, dan state management tidak diubah pada fase dokumentasi ini.
