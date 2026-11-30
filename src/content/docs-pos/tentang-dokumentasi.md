---
title: Tentang Dokumentasi
description: Informasi versi manual, konvensi penulisan, target pembaca, dan cakupan dokumentasi Velto POS beserta batasannya.
category: mulai
order: 6
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Informasi Dokumen & Panduan Penggunaan Manual (halaman 5)'
screenshots: []
keywords:
  - tentang dokumentasi
  - versi manual
  - konvensi
  - cakupan
  - target pembaca
related:
  - pengenalan-velto-pos
  - glosarium
  - troubleshooting
---

Halaman ini menjelaskan asal, versi, dan batas dokumentasi yang sedang Anda baca. Informasi diambil dari bagian **Informasi Dokumen & Panduan Penggunaan Manual** pada manual pengguna resmi Velto POS.

## Atribut dokumen

| Atribut | Detail |
| :--- | :--- |
| **Judul dokumen** | Panduan Pengguna Lengkap Aplikasi Velto POS (*Complete User Manual*) |
| **Versi dokumen** | 1.0.0 |
| **Versi sistem target** | Velto POS v2.4 (Laravel 13 + Inertia React) |
| **Tanggal terbit** | 25 November 2026 |
| **Bahasa** | Bahasa Indonesia |
| **Target pembaca** | Merchant Owner, Super Admin, Manager, Supervisor, dan Kasir (Platform Admin &amp; Support berada di luar cakupan) |

## Tujuan dokumentasi

Dokumentasi ini disusun sebagai referensi operasional, bahan pelatihan karyawan (*staff onboarding*), dan panduan serah terima pengguna. Nama tombol, kolom formulir, dan tangkapan layar diverifikasi terhadap perilaku aplikasi pada manual sumber, bukan disusun dari asumsi umum tentang aplikasi POS.

## Konvensi penulisan

- **Teks tebal** menandai nama tombol, tab, menu sidebar, atau opsi yang perlu diklik, misalnya **Bayar** atau **Settings**.
- **Penanda angka** pada manual PDF merujuk pada penanda bernomor biru di screenshot. Di dokumentasi web, penanda tersebut diganti dengan urutan langkah dan caption gambar yang menyebut bagian antarmuka terkait.
- **Kotak catatan** dipakai untuk menandai informasi tambahan:
  - **Tips** — saran praktis agar pekerjaan kasir atau admin lebih cepat dan rapi.
  - **Catatan** — ketergantungan hak akses peran, paket langganan, atau jenis bisnis (`business_type`).
  - **Penting / Peringatan** — tindakan sensitif yang berdampak pada keuangan, stok, atau penghapusan data.

## Cakupan dokumentasi

Dokumentasi ini mencakup aplikasi Velto POS untuk pengguna toko, mulai dari registrasi perusahaan, login, dashboard, pengaturan, katalog, inventaris, transaksi kasir, shift, pesanan, pelanggan, laporan, hingga tiket bantuan merchant.

Materi berikut **tidak** dibahas karena berada di area administrasi platform SaaS dengan audiens dan izin berbeda:

- Pengelolaan tenant lintas perusahaan (`/platform/companies`).
- Paket langganan platform, langganan aktif, dan keuangan SaaS.
- Helpdesk tiket platform beserta Kanban Board-nya.
- Voucher promo platform, broadcast pengumuman, changelog, pengaturan infrastruktur pusat, API documentation, dan audit trail pusat.

> **Catatan**
> Registrasi bisnis, pembayaran langganan, profil legal perusahaan, dan tiket bantuan merchant tetap dibahas karena dijalankan dari aplikasi toko oleh pengguna merchant. Yang tidak dibahas adalah pengelolaan platform oleh Platform Admin atau Platform Support.

## Batasan dan verifikasi

- Beberapa fitur bergantung pada paket langganan, jenis bisnis, atau peran akun. Ketersediaan menu pada akun Anda dapat berbeda dari contoh pada dokumentasi.
- Batasan perilaku yang diketahui—misalnya daftar promo yang hanya-baca atau ekspor laporan yang belum tersedia—dicatat pada artikel terkait, bukan disembunyikan.
- Jika tampilan aplikasi berbeda dari panduan, gunakan versi aplikasi yang sedang Anda pakai sebagai acuan dan laporkan perbedaannya ke tim Velto melalui [Layanan Bantuan (Tiket)](/docs/pos/layanan-bantuan-tiket/).

Sumber istilah lengkap tersedia pada [Glosarium](/docs/pos/glosarium/).
