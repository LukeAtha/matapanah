---
description: Tingkatkan interaksi GSAP hanya pada satu target
---
Terima satu target melalui $ARGUMENTS (misalnya hero, menu-mobile, tombol-aksi). Tingkatkan interaksi GSAP hanya untuk target tersebut.

Hormati docs/MOTION.md:
- Gunakan gsap dan @gsap/react saja; tidak ada library animasi tambahan.
- useGSAP dengan ref scope dan gsap.matchMedia(’(prefers-reduced-motion: no-preference)’).
- Berikan cleanup (return () => mm.revert()).
- Animasikan transform dan opacity saja; durasi 400–650 ms intro, stagger 60 ms, hover 200 ms.
- Tidak ada scroll hijack, tidak ada loading screen paksa, tidak ada animasi yang memblokir konten.
- Hormati prefers-reduced-motion; konten tetap terlihat tanpa JS.
- Pastikan perilaku responsif dan cleanup yang benar.

Jaga layout dan fungsionalitas tetap utuh. Jangan mengubah business logic atau i18n.
