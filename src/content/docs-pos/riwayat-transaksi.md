---
title: Riwayat & Detail Transaksi
description: Mencari transaksi, membaca ringkasan metrik, membuka detail order, mencetak ulang struk, dan menyinkronkan status pembayaran gateway.
category: pesanan
order: 1
updated: '2026-11-25'
source: 'user-manual/source/11-riwayat-transaksi-dan-refund.md §11.1–11.4'
screenshots:
  - 33-orders-history.png
  - 34-orders-detail.png
keywords:
  - orders
  - transaksi
  - riwayat
  - invoice
  - cetak ulang
  - tripay
related:
  - refund-dan-void
  - struk-dan-cetak
  - laporan-keuangan
---

Menu **Orders & Receipts** (pada tampilan kasir bernama **Transaction History**) di `/orders` menyimpan seluruh transaksi penjualan beserta rincian item, pajak, diskon, status pembayaran, metode bayar, dan tautan cetak ulang nota.

## Hak akses dan batasan data

- **Kasir** hanya dapat melihat dan mencetak ulang transaksi di outlet tempatnya bertugas, serta tidak memiliki akses refund atau void.
- **Supervisor, Manager, dan Super Admin** dapat memfilter riwayat transaksi di seluruh cabang perusahaan dan berwenang memproses **Refund** maupun **Void**.

## Mencari dan memeriksa riwayat transaksi

1. Klik **Orders & Receipts** (atau **Transaction History**) di sidebar.
2. Kartu ringkasan di bagian atas mengikuti filter aktif: **Total Omset**, **Total Pesanan**, **Transaksi Sukses**, **Menunggu Bayar**, dan **Refund / Void**.
3. Saring daftar dengan bilah filter:
   - **Cari Nomor Faktur** (`INV-...`).
   - **Dari Tanggal** dan **Sampai Tanggal**.
   - **Outlet** (untuk Supervisor ke atas).
   - **Status Pembayaran** (`paid`, `pending`, `refunded`, `voided`, `failed`).
   - **Metode Pembayaran** (`cash`, `transfer`, `qris`, `qris_manual`, `gateway`, `debit`, `credit`).
   - **Kasir / Staf**.
4. Gunakan ikon aksi cepat pada setiap baris:
   - **Pratinjau cepat** (ikon mata) — membuka modal ringkas nota tanpa berpindah halaman.
   - **Unduh PDF** (ikon dokumen) — membuka faktur resmi PDF A4 pada tab baru.
   - **Detail lengkap** (`/orders/{id}`) — membuka halaman detail transaksi penuh.

<figure class="doc-figure">
  <img src="/images/docs/pos/33-orders-history.webp" alt="Halaman riwayat transaksi dengan kartu metrik, filter pencarian, tabel transaksi, dan status pembayaran" width="1440" height="920" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.1 — Halaman Riwayat Transaksi beserta ringkasan metrik, bilah filter, dan status pembayaran.</figcaption>
</figure>

> **Tips**
> Untuk menelusuri selisih setoran, filter berdasarkan **Kasir** dan rentang tanggal shift yang bersangkutan, lalu bandingkan dengan halaman **Shifts & Kasir**.

## Detail transaksi

<figure class="doc-figure">
  <img src="/images/docs/pos/34-orders-detail.webp" alt="Halaman detail transaksi menampilkan rincian item, metode bayar, tombol cetak struk, PDF, dan opsi kirim digital" width="1440" height="1055" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.2 — Halaman Detail Transaksi dengan rincian item, metode bayar, dan aksi cetak.</figcaption>
</figure>

1. **Cetak ulang struk thermal POS58** — klik **Print Receipt** untuk mencetak melalui iframe, atau buka pratinjau cetak (`/receipt/{order}/print`) yang menyediakan pengalih lebar kertas **58 mm** dan **80 mm** serta tombol **Cetak Nota**.
2. **Unduh invoice PDF A4** — klik **PDF** untuk melihat atau mengunduh bukti transaksi format invoice A4 portrait full-width.
3. **Kirim struk digital** — klik **Kirim WhatsApp** (membuka pesan `wa.me` berisi tautan struk bertanda tangan) atau **Kirim Email** (mengirim nota ke email pelanggan). Tersedia bila fitur `has_digital_receipts` aktif.
4. **Cek status gateway (Tripay)** — khusus order berstatus `pending` dengan metode `gateway`, klik **Cek Status Gateway** untuk menyinkronkan status pembayaran terbaru dari server Tripay.

## Kendala umum

- **Transaksi tidak muncul untuk kasir** — kasir hanya melihat data outletnya. Periksa outlet tempat kasir bertugas.
- **Pembayaran gateway masih `pending`** — buka detail transaksi lalu klik **Cek Status Gateway**.
- **Tombol Refund / Void tidak terlihat** — hanya tampil untuk order berstatus `paid`, dan hanya untuk peran yang berwenang.
