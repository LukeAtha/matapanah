# Demo Matapanah
## Cara menjalankan
- npm install
- npm run dev (http://localhost:3000) → redirect ke /id
- npm run lint, npm run typecheck, npm run build, npm test

## Bukti uji
- Lint: ok
- Typecheck: ok
- Build: ok (route /[locale], proxy middleware)
- Tests: 7 pass (availability)

## Batas simulasi
- Frontend only, data sintetis, login demo tanpa password.
- Transaksi simulasi, bukti watermark DEMO.
- Tidak ada pembayaran riil, QR valid, atau data pribadi di storage.

## Keterbatasan
- Filter query, cart persist, account tickets/orders, edit admin belum interaktif (PARTIAL).
- Copy hero hardcode ID; kamus belum dipakai di hero.