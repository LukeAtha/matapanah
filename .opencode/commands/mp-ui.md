---
description: Jalankan satu tugas UI redesign menurut UI_STATE.md
---
Baca docs/UI_STATE.md untuk menentukan NEXT_UI, lalu baca docs/DESIGN_SYSTEM.md dan task saat ini di docs/UI_ROADMAP.md. Baca docs/MOTION.md bila tugas melibatkan animasi.

Jalankan tepat satu tugas UI (UI-00 s.d. UI-19). Jika tugas bersifat read-only (seperti UI-00 audit), hanya inspeksi dan catat temuan, jangan mengubah source code. Jika tugas melibatkan implementasi, pertahankan semua business logic, route, alur checkout/registrasi, state management, dan i18n (id/en). Jangan menambah dependensi.

Setelah selesai, jalankan verifikasi relevan (lint, typecheck, build, atau npm test bila berlaku) dan perbarui docs/UI_STATE.md: tandai tugas selesai, atur NEXT_UI ke tugas berikutnya, dan catat outstanding visual issues. Hentikan setelah satu tugas. Jangan melanjutkan ke tugas berikutnya dalam sesi yang sama.
