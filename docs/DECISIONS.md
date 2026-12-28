# Keputusan proyek
## Disepakati pemilik
- Matapanah adalah EO untuk berbagai jenis balapan. MVP meliputi event, tiket penonton, pendaftaran peserta, ranking dan shop. Aktor hanya user dan admin. Peserta adalah user yang mendaftarkan diri atau tim. Pengunjung anonim adalah kondisi sebelum login.
- Frontend dahulu, Next.js + GSAP, i18n, hitam dominan dan hijau sekunder. Backend belum dipilih. BYON menjadi rujukan susunan informasi olahraga. Buat karya orisinal.
## Default usulan yang dapat direvisi
- Next.js App Router, TypeScript strict, npm, Tailwind CSS, next-intl, gsap dan @gsap/react. Gunakan versi stabil kompatibel, periksa Node dan peer dependencies. Simpan satu lockfile. Tanpa library animasi kedua. Pakai CSS untuk hover biasa.
- /id dan /en, default id, IDR. Zona waktu milik tiap event. Informasi publik bebas dilihat. Login simulasi saat mengirim transaksi. Tidak ada kredensial atau otorisasi riil.
- Perubahan demo disimpan lokal per browser tanpa data sensitif. Administrasi terpisah dalam layout sendiri. Produk demo menggunakan pengambilan di venue. Pendaftaran dapat gratis atau berbayar. Aturan, biaya, jadwal, stok, klasemen dan identitas visual contoh perlu konfirmasi sebelum produksi.
- Di luar tahap ini termasuk live timing, QR valid untuk masuk, verifikasi dokumen, pembayaran riil, autentikasi server, pengiriman dan deployment.
## Log perubahan
Tambahkan satu baris per keputusan baru dengan tanggal, alasan dan modul terpengaruh. Jangan mengubah keputusan pemilik tanpa instruksi.
