---
title: Laporan Keuangan
description: Membaca laporan omset, laba, distribusi pembayaran, kategori terlaris, dan profitabilitas produk pada halaman Financial & Sales Intelligence.
category: laporan
order: 1
updated: '2026-11-25'
source: 'user-manual/source/13-laporan-keuangan-dan-analitik.md §13.1–13.3'
screenshots:
  - 47-reports-financial.png
keywords:
  - laporan
  - keuangan
  - omset
  - laba
  - margin
  - metode bayar
related:
  - laporan-laba-rugi
  - pengeluaran-operasional
  - bahan-baku-dan-resep
---

Halaman **Financial & Sales Intelligence** (`/admin/reports/financial`) merangkum omset, HPP, margin, distribusi metode bayar, kategori terlaris, dan rincian biaya dalam satu tampilan.

## Hak akses dan prasyarat

- Khusus **Super Admin / Company Owner**. Manager, Supervisor, dan Kasir tidak memiliki akses ke `/admin/reports/*`.
- Membutuhkan fitur paket `has_simple_finance_report`.

## Membuka dan memfilter laporan

1. Buka menu **Reports** di sidebar (atau *Dashboard → Finance & Accounting → Financial Analytics*).
2. Gunakan sub-menu di bagian atas untuk berpindah antara **Overview**, **Expenses**, tautan **Profit & Loss**, dan **Staff Performance**.
3. Pilih **Outlet** tertentu atau seluruh cabang, tentukan **Dari Tanggal** dan **Sampai Tanggal**, lalu klik **Apply Filter**.

## Indikator pada tab Overview

- **Gross Sales & Net Sales** — penjualan kotor sebelum pajak/diskon dibanding penjualan bersih setelah diskon dan pembatalan/refund.
- **Gross Profit & Net Profit** — laba kotor setelah dikurangi modal HPP/COGS, serta laba bersih setelah dikurangi biaya operasional (*Expenses*).
- **Daily Revenue Trajectory** — grafik pergerakan omset harian pada rentang tanggal terpilih.
- **Payment Breakdown & Refunds/Voids** — distribusi nominal penjualan berdasarkan metode bayar (*Cash, QRIS Manual, Transfer, Gateway*) serta rekap transaksi batal/refund.
- **Top Categories by Revenue** — kategori produk penyumbang omset terbesar.
- **Product Profitability (COGS/HPP)** — bila HPP aktif, tabel merinci kuantitas terjual, pendapatan, modal HPP, laba, dan persentase margin masing-masing varian.

<figure class="doc-figure">
  <img src="/images/docs/pos/47-reports-financial.webp" alt="Halaman Financial and Sales Intelligence dengan ringkasan omset, laba bersih, grafik harian, dan distribusi pembayaran" width="1440" height="1215" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 13.1 — Financial & Sales Intelligence dengan ringkasan omset, laba bersih, dan distribusi pembayaran.</figcaption>
</figure>

## Cara membaca angka

- **Net Sales** selalu lebih kecil atau sama dengan **Gross Sales**. Selisihnya berasal dari diskon, refund, dan void pada periode yang sama.
- **Net Profit** hanya akurat bila seluruh pengeluaran operasional dicatat pada menu **Expenses** dan resep HPP sudah lengkap.
- **Payment Breakdown** memakai nominal transaksi yang dibayar, bukan jumlah item. Pembayaran gateway yang masih `pending` tidak dihitung sebagai penjualan lunas.

> **Catatan**
> Laporan keuangan, laba rugi, dan performa staf berfokus pada tampilan web interaktif dan tidak memiliki tombol ekspor langsung. Ekspor PDF/Excel/CSV saat ini tersedia pada modul **Shifts & Kasir**. Ringkasan berkala dapat dikirim melalui email dengan mengaktifkan **Settings → Laporan Otomatis**.
