# Panduan Laporan Produksi (Solderindo)

## Isi folder
- index.html : aplikasi (semua tampilan dan logika ada di file ini)
- manifest.webmanifest : nama, warna, dan ikon saat dipasang di layar utama
- sw.js : service worker (aplikasi bisa dibuka saat offline)
- icon-192.png, icon-512.png, favicon-32.png, apple-touch-icon.png : ikon

## Cara memasang di hosting (GitHub Pages)
1. Buat repo publik, misalnya LaporanProduksi.
2. Upload semua file di folder ini langsung di root repo (jangan dalam folder).
3. Settings > Pages > pilih branch main, folder /root, lalu Save.
4. Tunggu 1–2 menit, buka https://NAMA_AKUN.github.io/LaporanProduksi/
5. Refresh dengan Ctrl+F5 setiap kali ada file baru.

## Database (Supabase)
Tabel yang dipakai: batches, settings, audit, profiles.
- batches : data batch (kolom id dan data jsonb)
- settings : pengaturan dengan key "all" (alias, sasaran, ubah, target) dan key "dross"
- audit : riwayat perubahan batch
- profiles : email dan peran (admin, operator, viewer)

Kebijakan akses (RLS) dan fungsi is_admin() dibuat lewat SQL Editor.
Jangan ubah atau hapus policy tanpa mencatat dulu.

## Cara menambah akun
1. Daftarkan Gmail di Google Auth Platform > Audience > Test users (batas 100).
2. Orang tersebut login sekali di aplikasi, otomatis masuk sebagai viewer.
3. Admin mengubah peran lewat Pengaturan > Akses pengguna.

Peran:
- admin : input, edit, hapus, atur akses
- operator : input dan edit
- viewer : hanya melihat

## Tombol penting
- Backup : simpan cadangan batch, sasaran, dross, dan target ke file .json
- Restore : muat file backup (data yang sudah ada tidak ditimpa)
- Sinkron sekarang : kirim perubahan ke server (Pengaturan)

## Kalau ada masalah
- "Failed to fetch" : cek apakah project Supabase sedang paused, lalu Restore project.
- "permission denied" : cek grant dan policy di tabel terkait.
- Perubahan tidak terlihat : Ctrl+F5, atau tunggu beberapa menit setelah upload.

## Pemasangan ulang dari nol
Kalau repo hilang: buat repo baru, upload file dari folder ini, aktifkan GitHub Pages, lalu
di Google Cloud dan Supabase perbarui alamat situs (JavaScript origin, redirect URI, Site URL).
