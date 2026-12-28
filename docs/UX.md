# Rancangan pengalaman
Bayangkan penonton menemukan event dari tautan Instagram pada ponsel. Di layar pertama ia bisa menjawab apa, kapan, di mana dan untuk siapa. Pembalap yang membuka tautan sama dapat memeriksa kelas dan biaya sebelum mengisi formulir.

## Beranda
1. Header dengan wordmark MATAPANAH miring, Event, Ranking, Shop, ID/EN, Akun dan Beli Tiket. Logo kembali ke beranda. Menu ringkas di ponsel. Tampilkan hanya tujuan yang sudah berfungsi. Tambahkan tautan saat rutenya tersedia.
2. Hero editorial satu event. Foto aksi di kanan, sisi kiri gelap. Letakkan label jenis balap dan seri, judul besar dua baris, tanggal lokal, venue, dua aksi “Beli Tiket” dan “Daftar Balap”. Detail event lewat judul atau tautan teks. Bila keduanya tersedia, tombol pertama solid hijau dan kedua outline putih. Bila hanya satu, jadikan aksi utama. Jika semua tutup, prioritaskan jadwal atau hasil. Jangan arahkan tiket ke registrasi. Sebelum modul transaksi siap, tampilkan detail beserta status ketersediaan saja.
3. Kalender terdekat berisi tiga baris dengan tanggal besar, disiplin, kota, dan status. Disusul klasemen pilihan berisi tiga posisi untuk satu kompetisi dan kelas. Terakhir, tiga produk, kontak EO dan footer. Jangan buat daftar sponsor fiktif. Hindari carousel otomatis.
4. Pada hari balap prioritaskan jadwal, navigasi venue jika ada tautan valid, dan hasil yang sudah terbit. Seusai lomba tampilkan hasil per kelas dan seri berikut. Transaksi ditutup sesuai jadwal masing-masing.
## Gaya
Token terpusat di globals.css. Canvas #050505, surface #121212, line #303030, text #FAFAFA, muted #B3B3B3, accent #39FF14 dengan teks hitam. Hijau untuk tindakan dan penunjuk aktif. Sertai warna dengan label. Heading condensed italic uppercase, body sans jelas, angka tabular. Pakai font lokal berlisensi bila ada, fallback sistem tanpa ketergantungan jaringan build.
Kontainer 1280px, gutter 16/24/48, grid 4/8/12, ritme 8px. Hero desktop 60–75svh dengan tinggi fleksibel, mobile gambar di atas menyatu dengan judul. Potongan diagonal hanya pada aksen. Hindari kotak berulang, glassmorphism, glow berlebih dan tampilan dashboard pada beranda. Bila aset belum ada gunakan SVG lintasan orisinal, pola garis start, nomor seri besar dan label demo. Jangan ambil aset BYON.
## Gerak
Gunakan useGSAP dalam client island dengan ref scope, cleanup dan gsap.matchMedia untuk prefers-reduced-motion. Intro 400–650ms, stagger 60ms, transform/opacity. Gunakan ScrollTrigger hanya untuk elemen di bawah lipatan jika bermanfaat. Konten tetap terlihat tanpa JS. Tanpa scroll hijack, loader paksa atau animasi angka yang menyamarkan hasil. Uji pindah bahasa dan kembali tanpa trigger ganda.
## Bahasa
ID “Beli Tiket” / EN “Buy Tickets”, “Daftar Balap” / “Enter Race”, “Klasemen” / “Standings”, “Hasil Seri” / “Round Results”. Pakai label singkat dan kalimat alami. Format tanggal dan uang melalui Intl. Beri label “Mode demo • data simulasi” di semua layout.
