# Matapanah • kontrak kerja lintas model
Jawab dalam bahasa Indonesia. Kode, identifier dan nama file dalam English. Prioritaskan instruksi langsung pemilik. Pertahankan keputusan di docs/DECISIONS.md. Jika berubah, catat alasan dan dampaknya.

1. Baca docs/STATE.md dan docs/DECISIONS.md. Cek git status bila tersedia. Pilih satu tugas dari docs/tasks sesuai NEXT. Baca hanya dokumen rujukannya dan kode yang relevan. Jangan memuat seluruh repo, lockfile, build output atau riwayat chat.
2. Sebutkan tujuan, maksimal 4 langkah dan file yang diperkirakan berubah. Untuk permintaan implementasi langsung kerjakan. Jika diminta rencana, jangan mengedit. Jika ada pekerjaan parsial, lanjutkan dari diff setelah memeriksa perilakunya.
3. Pertahankan kode pengguna. Jangan reset, menghapus berkas pengguna, commit, push, deploy, memanggil layanan berbayar, membaca rahasia atau memasang dependency yang tak terkait. Satu task per sesi. Hindari refactor lintas modul. Jika terlalu besar, selesaikan satu bagian yang bisa diuji dan catat PARTIAL.
4. Frontend simulasi saja. Gunakan token, komponen, routing, kontrak data bersama. Semua copy termasuk error, aria dan status di kamus id/en. Dilarang menambah role, framework kedua, backend, aturan pertandingan universal atau data resmi rekaan.
5. Periksa diff dan jalankan pemeriksaan terkait di docs/QA.md. Jangan mematikan lint, type checking atau mengarang hasil tes. Catat kegagalan lama secara terpisah. Setelah dua perbaikan dengan error sama, hentikan percobaan berulang dan catat diagnosis.
6. Perbarui docs/STATE.md dengan bukti singkat. DONE hanya jika kriteria terpenuhi dan teruji. Jika belum, pertahankan NEXT dan jelaskan langkah tersisa. Ringkas respons akhir dalam 6 baris berisi hasil, file inti, tes, keterbatasan, NEXT dan satu perintah lanjutan. Jangan cetak ulang semua kode.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
