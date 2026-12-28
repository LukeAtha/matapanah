# Motion System • Matapanah

## Alat
- `gsap` dan `@gsap/react` yang sudah terpasang. Tidak ada library animasi tambahan.

## Pemasangan animasi
- Gunakan `useGSAP` di client island dengan `ref scope`.
- Animasi di-scopel via `gsap.matchMedia()`.
- Selalu berikan fungsi cleanup (`return () => mm.revert()`).
- `prefers-reduced-motion: no-preference` menjadi kondisi default untuk animasi masuk; jika reduced motion, animasi dihilangkan atau diubah menjadi fade instan tanpa transform yang mengganggu.

## Timing dan easing
| Jenis | Durasi | Easing |
|-------|--------|--------|
| Intro masuk halaman | 400–650 ms | `power2.out` / `power3.out` |
| Stagger elemen | 60 ms | `power2.out` |
| Hover tombol / link | 200 ms | `power1.out` |
| Transisi overlay / modal | 300 ms | `power2.out` |
| Reveal scroll (ScrollTrigger) | 600–800 ms | `power2.out` |

## Perilaku hover
- Tombol utama: opacity berubah pada accent-hover, transform translasi sangat halus (maksimal 2–4px), tidak ada glow berlebih.
- Link navigasi: warna teks berubah dari muted ke putih / accent, tanpa underline berlebih.
- Semua interaksi pakai `transform` dan `opacity` saja (composite-properti, biaya rendering rendah).

## Perilaku mobile
- Animasi intro dipertahankan tetapi durasi dapat dikurangi sedikit pada layar kecil.
- Menu mobile buka/tutup pakai opacity + transform (slide ringkas), tidak memakai layout-thrashing.
- Target sentuh tetap minimum `44px` saat animasi aktif.
- Tidak ada scroll hijack; scroll native tetap prioritas.

## ScrollTrigger
- Hanya untuk elemen di bawah lipatan (below the fold) jika benar-benar bermanfaat.
- Tidak digunakan untuk memblokir konten atau memaksa loading layar.
- Konten tetap terlihat meskipun JavaScript animasi tidak dimuat.

## Dilarang
- Scroll hijack.
- Loading screen paksa.
- Animasi angka yang menyamarkan hasil.
- Library animasi selain GSAP.
- Animasi yang menutupi atau memblokir konten fungsional.

## Uji bahasa
- Saat pindah bahasa dan kembali, animasi tidak memicu dua kali; gunakan scope yang benar dan cleanup pada unmount.
