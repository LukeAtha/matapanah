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

<!-- impeccable:design-map -->
Name: Matapanah
Colors: primary: electric-pit-lime #09AA9E; primary-hover: electric-pit-lime-hover #0B7269; neutral-bg: asphalt-obsidian #050505; neutral-bg-secondary: paddock-slate #0D0D0D (+4 more in the sidecar)
Fonts: Anton (display); Barlow Condensed (headline, title); Inter (body); Rajdhani (numeric)
Type sizes: display clamp(2.5rem, 6vw, 4.5rem), headline clamp(1.5rem, 4vw, 3rem), title 1.25rem, body 1rem, numeric 1.5rem
Spacing: xs 8px, sm 16px, md 24px, lg 48px
Radius: sm 4px
North Star: "The Paddock Grid"
Rules:
- The Single-Signal Rule. Gunakan Electric Pit-Lane Lime hanya untuk aksi utama, status aktif, dan fokus keyboard agar sinyal visual tidak tumpul.
Don't:
- Don't tambahkan shadow dekoratif, gradien neon, sudut membulat besar, atau warna ungu/biru.
- Don't buat kartu bersarang atau widget gaya dashboard pada halaman publik.
- Don't gunakan font sistem (`Arial`) atau elemen teks hardcode tanpa kamus `next-intl`.
Do:
- Do gunakan variabel token `--mp-*` dan skala font `next/font/google` yang terpasang di `globals.css` dan `layout.tsx`.
- Do pertahankan tinggi minimum `44px` pada semua tombol, tautan navigasi, dan `<select>` di desktop maupun mobile.
- Do pertahankan satu landmark `<main id="main-content">` per halaman serta ring `:focus-visible` `#09AA9E`.
- Do tandai seluruh data contoh dengan label demo yang jujur dalam bahasa `id` dan `en`.
Components (7): Primary Button, Outline Button, Surface Card, Scrollable Data Table, Event Card, Status Chip, Locale Select
Full: .impeccable/design-full.md (read a section when you need its detail)
