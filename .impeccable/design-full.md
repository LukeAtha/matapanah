---
name: Matapanah
description: Platform event motorsport multi-disiplin bergaya editorial paddock dengan kontras tinggi hitam dan hijau elektrik.
colors:
  electric-pit-lime: "#09AA9E"
  electric-pit-lime-hover: "#0B7269"
  asphalt-obsidian: "#050505"
  paddock-slate: "#0D0D0D"
  carbon-surface: "#161616"
  chassis-border: "#292929"
  grid-white: "#F5F5F5"
  telemetry-ash: "#A1A1AA"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  numeric:
    fontFamily: "Rajdhani, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  sm: "4px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
components:
  button-primary:
    backgroundColor: "{colors.electric-pit-lime}"
    textColor: "{colors.asphalt-obsidian}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.electric-pit-lime-hover}"
  button-outline:
    backgroundColor: "{colors.asphalt-obsidian}"
    textColor: "{colors.grid-white}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  card-surface:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.grid-white}"
    rounded: "{rounded.sm}"
    padding: "24px"
---

# Design System: Matapanah

## Overview
**Creative North Star: "The Paddock Grid"**
Matapanah mengusung bahasa visual paddock balap yang tegas, industrial, dan editorial penuh presisi. Permukaan gelap menyerupai aspal lintasan malam memberi ruang penuh bagi tipografi balap berkecepatan tinggi, data jadwal, dan angka klasemen untuk terbaca dalam sekejap tanpa gangguan dekorasi.

Seluruh antarmuka menolak estetika dasbor generik, kartu membulat berlebihan, gradien ungu/biru, maupun efek kaca (*glassmorphism*). Setiap garis pemisah, jarak kelipatan 8px, dan sorotan hijau elektrik hadir untuk memandu keputusan nyata penonton maupun pembalap.

**Key Characteristics:**
- Kontras tinggi gelap-terang dengan satu aksen fungsional hijau elektrik.
- Tipografi display padat (*Anton* & *Barlow Condensed*) dipadukan angka tabular (*Rajdhani*).
- Hierarki datar berbasis perbedaan permukaan tonal dan garis batas 1px yang tajam.
- Target sentuh minimum 44px dan dukungan *reduced motion* di seluruh alur.

## Colors
Palet gelap bernada aspal dengan satu aksen hijau elektrik berenergi tinggi untuk aksi utama dan status aktif.

### Primary
- **Electric Pit-Lane Lime** (`#09AA9E`): Aksi utama, tombol solid, fokus keyboard, dan indikator status aktif (`upcoming`/`ongoing`).
- **Electric Pit-Lane Lime Hover** (`#0B7269`): Keadaan hover untuk tombol aksi primer.

### Neutral
- **Asphalt Obsidian** (`#050505`): Latar belakang utama halaman, header, dan footer.
- **Paddock Slate** (`#0D0D0D`): Latar belakang panel sekunder dan bagian bergantian di beranda.
- **Carbon Surface** (`#161616`): Permukaan kartu event, klasemen, merchandise, dan kontrol input.
- **Chassis Border** (`#292929`): Garis pemisah struktural 1px antar kartu, tabel, dan seksi.
- **Grid White** (`#F5F5F5`): Teks utama, judul, dan angka hasil berkecepatan baca tinggi.
- **Telemetry Ash** (`#A1A1AA`): Teks sekunder, metadata kota/waktu, dan keterangan status non-aktif.

### Named Rules
**The Single-Signal Rule.** Gunakan Electric Pit-Lane Lime hanya untuk aksi utama, status aktif, dan fokus keyboard agar sinyal visual tidak tumpul.

## Typography
**Display / Body / Numeric Fonts:** *Anton* (`Impact, sans-serif`) dan *Barlow Condensed* (`Arial Narrow, sans-serif`) untuk suara editorial lintasan, *Inter* (`system-ui, sans-serif`) untuk teks antarmuka, serta *Rajdhani* untuk angka tabular.

### Hierarchy
- **Display** (*Anton*, 400, `clamp(2.5rem, 6vw, 4.5rem)`, tinggi baris 1.08, tracking -0.02em): Judul besar Hero halaman utama.
- **Headline** (*Barlow Condensed*, 700 italic uppercase, `clamp(1.5rem, 4vw, 3rem)`, tinggi baris 1.2): Judul seksi beranda dan judul halaman publik/akun.
- **Title** (*Barlow Condensed*, 700 italic uppercase, 20px, tinggi baris 1.2): Judul kartu event dan produk.
- **Body** (*Inter*, 400, 16px, tinggi baris 1.6): Paragraf deskripsi, label navigasi, dan teks formulir.
- **Numeric** (*Rajdhani*, 700 tabular-nums, 24px, tinggi baris 1.2): Tanggal besar kalender race, posisi klasemen, poin, dan harga IDR.

## Layout
Kontainer terpusat maksimal 1280px dengan gutter responsif 16px (mobile 360px), 24px (tablet 768px), dan 48px (desktop 1280px+). Tata letak menggunakan ritme spasi kelipatan 8px (`8px`, `16px`, `24px`, `48px`) serta grid 1 kolom di mobile hingga 3 kolom pada seksi kalender, klasemen, dan showcase produk.

## Elevation & Depth
Flat tonal layering dengan batas tegas 1px (`#292929`), tanpa shadow dekoratif. Perbedaan kedalaman dicapai melalui pergeseran nilai latar (`#050505` → `#0D0D0D` → `#161616`) dan sorotan border `#09AA9E` saat hover atau fokus.

**Shadow Vocabulary**
- Tidak ada *drop-shadow* dekoratif pada kartu maupun tombol.

## Shapes
Sudut minimal yang konsisten (`4px` / `rounded`) pada tombol, kartu, badge status, dan input agar selaras dengan garis tegas chassis balap.

## Components
- **Primary Button:** Tombol aksi berenergi tinggi berlatar Electric Pit-Lane Lime (`#09AA9E`), teks Asphalt Obsidian (`#050505`), sudut `4px`, tinggi minimum `44px`, padding `8px 16px`; bergeser ke `#0B7269` / opacity saat hover dan menampilkan ring fokus `2px solid #09AA9E`.
- **Outline Button:** Aksi sekunder berlatar `#050505` dengan border `rgba(255,255,255,0.4)` atau `#292929`, teks `#F5F5F5`, sudut `4px`, tinggi minimum `44px`; berhighlight `#09AA9E` pada kartu produk atau hover ringan.
- **Surface Card:** Kartu datar berlatar Carbon Surface (`#161616`), border 1px `#292929`, sudut `4px`, padding `24px`; border berubah ke `#09AA9E` saat kartu interaktif di-hover.
- **Global Header & Mobile Drawer:** Bar navigasi `#050505` dengan garis bawah `#292929`, logo resmi Matapanah, pemilih bahasa `<select>`, tombol menu mobile `44x44px`, dan panel seluler `#161616` yang tertutup dengan `Escape`.
- **Scrollable Data Table:** Tabel akun dan admin dibungkus wadah `overflow-x-auto` agar konten melebar tetap dapat digulir secara lokal tanpa overflow halaman di `360px`.

## Do's and Don'ts
### Do:
- **Do** gunakan variabel token `--mp-*` dan skala font `next/font/google` yang terpasang di `globals.css` dan `layout.tsx`.
- **Do** pertahankan tinggi minimum `44px` pada semua tombol, tautan navigasi, dan `<select>` di desktop maupun mobile.
- **Do** pertahankan satu landmark `<main id="main-content">` per halaman serta ring `:focus-visible` `#09AA9E`.
- **Do** tandai seluruh data contoh dengan label demo yang jujur dalam bahasa `id` dan `en`.

### Don't:
- **Don't** tambahkan shadow dekoratif, gradien neon, sudut membulat besar, atau warna ungu/biru.
- **Don't** buat kartu bersarang atau widget gaya dashboard pada halaman publik.
- **Don't** gunakan font sistem (`Arial`) atau elemen teks hardcode tanpa kamus `next-intl`.
