---
title: Navigasi Antarmuka
description: Susunan sidebar untuk pengelola toko dan kasir, fungsi bilah atas, serta pintasan modul yang tidak tampil di sidebar.
category: mulai
order: 4
updated: '2026-11-25'
source: 'user-manual/source/03-dashboard-dan-navigasi.md §3.2'
screenshots: []
keywords:
  - sidebar
  - navigasi
  - topbar
  - cashier workspace
  - menu
related:
  - dashboard
  - referensi-hak-akses
---

Setelah login, pengguna disambut **Merchant Dashboard** (`/dashboard`). Tata letak sidebar, tombol cepat, dan isi dashboard menyesuaikan peran pengguna serta fitur paket langganan yang aktif.

## Sidebar pengelola toko

Untuk peran **Super Admin**, **Manager**, dan **Supervisor**, sidebar kiri memuat modul berikut:

| Menu | Fungsi | Rute |
| :--- | :--- | :--- |
| **Dashboard** | Ringkasan metrik harian dan panel peluncur aplikasi (*Applications & Tools*). | `/dashboard` |
| **Point of Sale** | Membuka terminal kasir. | `/pos` |
| **Products** | Katalog produk, varian, resep, dan manajemen kategori. | `/admin/products` |
| **Stock Levels** | Stok produk, stok bahan baku, transfer cabang, dan mutasi stok. | `/admin/inventory` |
| **Orders & Receipts** | Riwayat transaksi, cetak ulang struk, dan proses refund/void. | `/orders` |
| **Customers** | Direktori pelanggan dan pengaturan poin loyalitas (khusus Super Admin). | `/admin/customers` |
| **Shifts & Kasir** | Daftar shift kasir, persetujuan selisih kas, dan ekspor laporan shift. | `/admin/shifts` |
| **Staff & Roles** | Pengelolaan akun pengguna dan aturan shift (khusus Super Admin). | `/admin/users` |
| **Expenses** | Pencatatan pengeluaran operasional toko. | `/admin/expenses` |
| **Reports** | Analitik keuangan, laporan laba rugi, dan performa kasir (khusus Super Admin). | `/admin/reports/financial` |
| **Settings** | Pengaturan bisnis, cabang, pembayaran, dan pajak (khusus Super Admin). | `/admin/settings` |

> **Catatan**
> Sebagian halaman tidak tampil di sidebar, tetapi tetap dapat dibuka melalui kartu **Applications & Tools** di dashboard atau tombol di dalam modul terkait: **Materials (HPP)**, **Loyalty**, **Support Tickets**, **Audit Trail** (tombol di `/admin/shifts`), dan **Command Center** (Super Admin & Manager).

## Sidebar kasir

Agar fokus kerja di meja depan tetap terjaga, kasir hanya melihat empat menu:

1. **Dashboard** (`/dashboard`)
2. **Point of Sale** (`/pos`) — jika kasir belum membuka shift, menu ini memunculkan modal **Open Shift**.
3. **Shift & Kasir** (`/shift/current`) — ringkasan shift yang sedang berjalan.
4. **Transaction History** (`/orders`) — transaksi di outlet tempat kasir bertugas.

## Bilah atas dan sidebar yang dapat dilipat

- **Tombol lipat sidebar** (ikon panel kiri): memperkecil sidebar menjadi deretan ikon agar area tabel lebih lebar. Preferensi tersimpan otomatis di browser.
- **Label outlet / konteks aktif**: menampilkan informasi outlet atau bisnis yang sedang aktif. Nama outlet spesifik tampil lengkap pada kartu KPI **Active Outlet** di dashboard dan pada bilah atas terminal POS.
- **Tombol cepat `Open POS`**: langsung menuju terminal kasir.
- **Ikon lonceng notifikasi**: menampilkan pengumuman resmi dari tim platform. Klik pengumuman untuk menandainya telah dibaca.
- **Dropdown profil akun**: akses cepat ke **Personal Profile**, **Store Settings** (khusus Super Admin), dan **Sign Out** untuk keluar dari sesi.

> **Tips**
> Gunakan tombol lipat sidebar saat memeriksa tabel stok atau riwayat transaksi yang memiliki banyak kolom. Preferensi tidak perlu diatur ulang setiap kali login pada perangkat yang sama.
