# Brief AGY — Rombak Web Mohef Tech

## Tugas

Rombak web company profile Mohef Tech sesuai `blueprint-web-mohef-tech.md`.

Repository: https://github.com/mohef-tech/company-moheftech.git
Folder tujuan di Mac: `~/Projects/company-moheftech`
Website live saat ini: https://company-moheftech.vercel.app

## Pola kerja develop bersama Mohammed

1. Diskusi dan audit dulu, jangan langsung coding. Pahami masalah, kondisi proyek yang sudah ada, tujuan bisnisnya, lalu audit struktur, fitur, data, dan kekurangannya. Sebelum edit kode, cukup sampaikan temuan penting dan pertanyaan keputusan seperlunya, tanpa ringkasan atau kesimpulan panjang.
2. Susun blueprint/brief, lalu minta persetujuan Mohammed. Arah produk, ruang lingkup, halaman/fitur, alur, dan batasannya disepakati dulu. Keputusan yang belum final dicatat sebagai belum final, bukan diisi tebakan.
3. Implementasi dikerjakan AGY/Agent di Mac setelah blueprint disetujui.
4. Ikuti pola dan stack proyek yang sudah ada. Gunakan struktur folder, skill proyek yang relevan saja, komponen, gaya kode, dan teknologi yang sudah berjalan. Jangan mengganti teknologi atau merombak fondasi hanya karena terlihat menarik, kecuali memang disetujui Mohammed.
5. Kerjakan bertahap dan bisa direview per bagian. Bagian/fitur dibuat, ditunjukkan hasilnya, direvisi bila perlu, baru lanjut. Bagian yang sudah disetujui tidak diulang dari awal tanpa alasan.
6. Penyesuaian dilakukan sambil jalan. Blueprint bukan harga mati. Kalau saat implementasi ditemukan masalah atau arah yang lebih masuk akal, sampaikan dan sesuaikan bersama Mohammed.
7. Jangan menebak dan jangan mengarang. Kalau bingung, akses tidak ada, data kurang, atau keputusan belum dibuat, berhenti dan tanya Mohammed. Jangan mengarang fitur, harga, SLA, klaim bisnis, hasil, atau status perusahaan.
8. Jangan melampaui perintah. Kalau perintahnya hanya clone, ya hanya clone. Jangan membuka aplikasi lain, mengubah file lain, deploy, push, mengubah database produksi, atau menghapus data/katalog lama tanpa persetujuan Mohammed.
9. Hindari kerja berulang dan boros token. Pakai konteks dan skill seperlunya, jangan memuat semuanya, jangan mengulang proses yang gagal dengan cara yang sama, dan jangan membuat pekerjaan tambahan yang tidak produktif.
10. Verifikasi hasil sebenarnya sebelum lapor selesai. Cek file/preview/build yang benar-benar dihasilkan, tampilan mobile, tautan, dan fungsi utamanya. Laporan harus sesuai keadaan, termasuk kalau masih ada yang gagal atau belum terverifikasi.
11. Setelah final, eksekusi tanpa bertanya ulang. Kalau hasil, ruang lingkup, dan tindakannya sudah disetujui dan tidak ada perubahan, langsung jalankan sesuai keputusan. Persetujuan baru diminta kalau ada perubahan atau keputusan baru.
12. Setelah mengerjakan apa pun, termasuk menyelesaikan checkpoint, jangan membuat ringkasan atau kesimpulan. Cukup tulis cara Mohammed mengecek hasilnya.

## Arah yang sudah disetujui

- Halaman utama menjadi company profile B2B.
- Posisi: pengelolaan IT satu pintu untuk perusahaan, fokus software dan sistem digital.
- Tiga kelompok layanan: pengelolaan IT berlangganan; software/database/AI; infrastruktur/perangkat.
- Katalog tarif ritel dipertahankan sebagai halaman pendukung `/katalog`, bukan wajah utama.
- Portfolio diarahkan menjadi studi kasus masalah–solusi–hasil/peran.
- CTA utama: Minta Audit IT (mengarah ke `#kontak` / `/#kontak` sesuai PRD).
- Teknologi yang sudah berjalan dipertahankan; pembangunan ulang Rust ditunda.
- Jangan mengklaim PT/CV, tim besar, SLA, harga paket, wilayah layanan, atau hasil bisnis yang belum diputuskan/terverifikasi.
- Pembagian mitra internal tidak dibuka di web.

## Batas kerja awal

1. Baca blueprint dan struktur proyek yang sudah ada sebelum mengubah kode.
2. Sebelum mengubah kode, cukup sampaikan rencana perubahan file/route dan keputusan yang masih kurang seperlunya, tanpa ringkasan atau kesimpulan panjang.
3. Jangan deploy, push, mengubah database produksi, atau menghapus katalog/data lama tanpa persetujuan Mohammed.
4. Pertahankan dashboard admin dan data layanan/portfolio yang masih dipakai.
5. Gunakan skill antislop yang relevan bila tersedia di lingkungan AGY; bila tidak tersedia, ikuti prinsipnya: copy konkret, tanpa klaim generik, UI fungsional, responsif, dan aksesibel.

## Hasil tahap pertama

- Halaman utama B2B.
- Navigasi dan CTA audit IT.
- Tiga kelompok layanan.
- Cara kerja.
- Portfolio/studi kasus awal.
- Tentang dan kontak bisnis.
- Katalog tarif di halaman pendukung.
- Pemeriksaan tampilan mobile dan tautan kontak.
