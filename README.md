# Mohef Tech — Company Profile & Katalog Layanan

Mohef Tech menyediakan solusi IT untuk hardware dan software: dari maintenance, troubleshooting, dan upgrade perangkat, sampai pengembangan software custom.

> Tagline: "Solusi IT terbaik untuk Anda"

🌐 Website live: https://company-moheftech.vercel.app

## Layanan

Layanan dikelompokkan dalam tiga pilar:

### Perangkat & Jaringan
Hardware, Networking, CCTV, dan Printer — termasuk install ulang, perawatan, troubleshooting, dan upgrade perangkat.

### Aplikasi Custom
Software dan development: aplikasi kasir, sistem gudang, sistem penjadwalan, chatbot, dan sistem custom lain sesuai kebutuhan usaha Anda.

### Konsultasi & Maintenance
Konsultasi IT dan perawatan berkala agar perangkat dan sistem tetap berjalan dengan baik.

## Harga Referensi

Setiap layanan memiliki opsi harga dengan tiga jenis:

- **Pasti** — harga tetap, untuk layanan hardware, di luar biaya sparepart.
- **Mulai dari** — untuk layanan software, berdasarkan tingkat kompleksitas (sederhana, menengah, kompleks).
- **Konsultasi** — untuk kebutuhan yang baru bisa diperkirakan setelah diskusi.

> Harga yang tampil di website adalah harga referensi dan dapat menyesuaikan kondisi dan kebutuhan — kecuali layanan hardware yang harganya pasti. Harga final selalu dibahas lewat WhatsApp sebelum pengerjaan dimulai.

## Cara Website Ini Bekerja

- Setiap layanan punya halaman dan link sendiri dengan preview WhatsApp yang rapi — kirim satu link, client langsung melihat detail dan harga referensinya tanpa harus mengetik ulang.
- Cari layanan lewat kolom pencarian berdasarkan nama, kategori, dan deskripsi.
- Klik konsultasi, pesan WhatsApp sudah terisi otomatis dengan nama layanan yang ditanyakan.
- Admin mengelola layanan, opsi harga, riwayat perubahan harga, portfolio, dan pengaturan dari satu dashboard — tanpa menyentuh kode.

## Portfolio

Website ini menampilkan kartu portfolio proyek nyata Mohef Tech (sistem kasir, sistem gudang, sistem penjadwalan, chatbot, dan lainnya) beserta tautan GitHub. Proyek milik instansi atau client hanya ditampilkan dengan izin.

## Stack

Next.js 16 + TypeScript, Tailwind CSS, Prisma + PostgreSQL, autentikasi custom single-admin, validasi Zod. Satu aplikasi modular monolith: website publik, dashboard admin, dan API dalam satu repository.

## Menjalankan Secara Lokal

```bash
npm install
npx prisma generate
npm run dev
```

Atur environment variable `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, dan `SESSION_SECRET` sebelum menjalankan (lihat `PRD_moheftechcompany_v1.1.md` §37). Buka http://localhost:3000. Dashboard admin ada di `/admin`.

## Butuh Layanan IT?

Ceritakan kebutuhan Anda — perangkat, jaringan, CCTV, printer, atau aplikasi custom. Konsultasi dulu lewat WhatsApp, tanpa komitmen:

[Hubungi Mohef Tech via WhatsApp](https://wa.me/6282336744354)
