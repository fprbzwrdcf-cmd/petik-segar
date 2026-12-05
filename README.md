# Petik Segar – Toko Buah

Website toko buah dengan keranjang, total otomatis, pembayaran transfer BCA, dan mode admin (kata sandi) untuk mengubah nama, harga, stok, dan foto.

## Isi folder

- `index.html` – halaman website
- `img/` – foto buah
- `api/login.js` – cek kata sandi admin
- `api/data.js` – baca & simpan daftar buah/harga (Vercel Blob)
- `api/upload.js` – upload foto baru (Vercel Blob)

## Cara pasang

1. Upload semua isi folder ini ke repository GitHub baru (misal `petik-segar`).
2. Di Vercel: **Add New › Project** › pilih repo itu › **Deploy** (tanpa ubah setting).
3. Di project Vercel: **Storage › Create › Blob** › sambungkan ke project ini. (Otomatis membuat `BLOB_READ_WRITE_TOKEN`.)
4. **Settings › Environment Variables** › tambah `ADMIN_PASSWORD` = kata sandi admin pilihanmu.
5. **Deployments › Redeploy** supaya pengaturan baru terpakai.

## Cara ubah harga

Buka website › gulir ke bawah › **Masuk admin** › masukkan `ADMIN_PASSWORD` › ubah › **Simpan perubahan**.

Simpan pertama kali membuat salinan data di Vercel Blob; setelah itu semua pengunjung melihat harga terbaru.
