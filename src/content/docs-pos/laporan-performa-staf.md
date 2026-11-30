---
title: Laporan Performa Staf
description: Menilai jumlah shift selesai, omset, selisih kas, refund, dan indeks keandalan setiap kasir.
category: laporan
order: 3
updated: '2026-11-25'
source: 'user-manual/source/13-laporan-keuangan-dan-analitik.md §13.5–13.6'
screenshots:
  - 49-reports-cashier-performance.png
keywords:
  - performa kasir
  - staff performance
  - selisih kas
  - refund
  - keandalan
related:
  - pengawasan-shift-dan-audit
  - laporan-keuangan
---

**Cashier Performance** (`/admin/reports/cashier-performance`) mengevaluasi kedisiplinan shift, total penjualan, jumlah selisih kas, dan tingkat refund per anggota tim.

## Hak akses dan prasyarat

- Khusus **Super Admin / Company Owner**, dengan fitur paket `has_staff_analytics`.

## Membuka laporan

1. Klik sub-menu **Staff Performance** atau kartu **Staff Performance** di dashboard.
2. Saring berdasarkan cabang (**Outlet Filter**) dan rentang tanggal, lalu klik **Filter Staff**.

## Kolom yang ditampilkan

- **Staff Identity** — nama staf beserta peran dan cabang tugasnya.
- **Completed Shifts** — jumlah shift yang diselesaikan pada periode terpilih.
- **Sales Generated** — total omset penjualan yang diproses staf tersebut.
- **Cash Discrepancy** — akumulasi selisih kas tunai saat tutup shift (*surplus* atau *deficit*).
- **Refunds / Voids** — frekuensi pembatalan transaksi yang melibatkan akun terkait.
- **Reliability** — predikat keandalan **High**, **Standard**, atau **Watch** bila terdapat catatan selisih kas signifikan.

<figure class="doc-figure">
  <img src="/images/docs/pos/49-reports-cashier-performance.webp" alt="Laporan performa kasir dan staf dengan jumlah shift selesai, omset, selisih kas, refund, dan indeks keandalan" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 13.3 — Laporan Staff &amp; Cashier Performance untuk memantau omset dan akurasi kas per staf.</figcaption>
</figure>

## Menafsirkan hasil

- **Cash Discrepancy** adalah akumulasi absolut; nilai positif dan negatif dapat saling mengurangi bila hanya melihat total. Buka detail shift untuk menelusuri per kejadian.
- **Refunds / Voids** yang tinggi tidak selalu berarti masalah—bisa jadi staf menangani banyak koreksi. Bandingkan dengan **Sales Generated**.
- Predikat **Watch** muncul ketika terdapat catatan selisih kas signifikan; gunakan halaman **Shifts & Kasir** untuk meninjau shift terkait.

> **Catatan**
> Laporan performa staf tidak memiliki tombol ekspor. Rekapan shift per periode dapat diunduh dalam format PDF, Excel, atau CSV melalui `/admin/shifts`.
