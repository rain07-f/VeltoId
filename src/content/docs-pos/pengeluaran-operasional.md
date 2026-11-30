---
title: Pengeluaran Operasional
description: Mencatat biaya operasional toko per kategori, meninjau total pengeluaran, dan memahami pengaruhnya terhadap laba bersih.
category: laporan
order: 4
updated: '2026-11-25'
source: 'user-manual/source/12-pelanggan-loyalitas-dan-pengeluaran.md §12.4'
screenshots:
  - 46-expenses-list.png
keywords:
  - pengeluaran
  - expenses
  - biaya operasional
  - laba bersih
related:
  - laporan-keuangan
  - laporan-laba-rugi
---

Menu **Expenses** (`/admin/expenses`) mencatat pengeluaran biaya operasional harian agar perhitungan laba bersih pada laporan keuangan mencerminkan kondisi usaha sebenarnya.

## Hak akses dan prasyarat

- **Super Admin**, **Manager**, dan **Supervisor**.
- Membutuhkan fitur paket `has_expense_management`.
- Akses melalui sidebar **Expenses** atau *Dashboard → Finance & Accounting → Expenses*.

## Mencatat pengeluaran

1. Buka menu **Expenses** (`/admin/expenses`).
2. Periksa kartu ringkasan **Total Pengeluaran** serta rincian total biaya per kategori di bagian atas layar.
3. Klik **Catat Pengeluaran**.
4. Pada modal formulir:
   - Pilih **Kategori Biaya**: `Salary / Gaji`, `Rent / Sewa`, `Electricity / Listrik`, `Supplies / Perlengkapan`, `Marketing`, `Transport`, `Maintenance / Perawatan`, atau `Other`.
   - Masukkan **Jumlah (Rp)**.
   - Tentukan **Tanggal** transaksi pengeluaran.
   - Ketik **Keterangan / Catatan** yang jelas, misalnya “Pembelian es batu kristal & air mineral galon”.
5. Simpan. Pengeluaran langsung memotong nilai *Net Profit* pada laporan keuangan dan laba rugi untuk periode tanggal yang sama.

<figure class="doc-figure">
  <img src="/images/docs/pos/46-expenses-list.webp" alt="Halaman manajemen pengeluaran operasional dengan total biaya per kategori dan log pengeluaran toko" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 12.4 — Halaman Expense Management dengan total biaya per kategori dan log pengeluaran.</figcaption>
</figure>

## Mengaudit dan mengoreksi catatan

- Gunakan kolom pencarian, filter kategori, dan rentang tanggal untuk memeriksa riwayat biaya.
- Jika terjadi kekeliruan input, hapus catatan melalui ikon hapus di sisi kanan baris, lalu buat entri baru yang benar.

> **Catatan**
> Fitur edit langsung pada baris tabel belum tersedia. Koreksi dilakukan dengan menghapus lalu membuat ulang entri.

## Kendala umum

- **Menu Expenses tidak muncul** — periksa fitur `has_expense_management` pada paket dan peran akun.
- **Laba bersih tidak berubah setelah mencatat biaya** — pastikan tanggal pengeluaran berada di dalam rentang filter laporan.
- **Salah kategori** — hapus entri dan buat ulang dengan kategori yang benar; nilai kategori memengaruhi rincian biaya per kategori.
