---
title: Laporan Laba Rugi
description: Menyusun laporan laba rugi operasional dan membandingkannya dengan periode sebelumnya pada Velto POS.
category: laporan
order: 2
updated: '2026-11-25'
source: 'user-manual/source/13-laporan-keuangan-dan-analitik.md §13.4'
screenshots:
  - 48-reports-profit-loss.png
keywords:
  - laba rugi
  - profit loss
  - pendapatan
  - cogs
  - operasional
  - komparasi
related:
  - laporan-keuangan
  - pengeluaran-operasional
---

**Profit & Loss Statement** (`/admin/reports/profit-loss`) menyajikan laporan laba rugi terstruktur yang dapat dibandingkan langsung dengan periode sebelumnya.

## Hak akses dan prasyarat

- Khusus **Super Admin / Company Owner**, dengan fitur paket `has_simple_finance_report`.

## Membuat laporan

1. Klik sub-menu **Profit & Loss** dari halaman Reports, atau kartu **Profit & Loss** di dashboard.
2. Pilih **Outlet Filter** dan tentukan periode laporan (**Dari Tanggal** dan **Sampai Tanggal**).
3. Klik **Compare Periods** agar sistem menyandingkan performa periode aktif (*Current Period*) dengan periode setara sebelumnya (*Prior Comparable Period*), lengkap dengan persentase naik/turun.

## Empat seksi laporan

1. **Operational Revenue** — pendapatan penjualan bersih.
2. **Cost of Goods Sold (COGS / HPP)** — modal bahan baku atau harga pokok produk.
3. **Operating Expenses** — total biaya operasional tercatat pada menu Expenses.
4. **Net Operating Profit** — laba atau rugi bersih operasional.

<figure class="doc-figure">
  <img src="/images/docs/pos/48-reports-profit-loss.webp" alt="Laporan laba rugi dengan empat seksi standar dan perbandingan periode sebelumnya beserta persentase perubahan" width="1440" height="1024" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 13.2 — Statement of Operations / Laporan Laba Rugi dengan perbandingan periode sebelumnya.</figcaption>
</figure>

## Menafsirkan hasil

- **Net Operating Profit** negatif berarti biaya operasional dan HPP melebihi pendapatan bersih pada periode tersebut.
- Kenaikan pendapatan yang tidak diikuti kenaikan laba biasanya disebabkan kenaikan HPP atau pengeluaran; periksa seksi 2 dan 3 sebelum menyimpulkan.
- Perbandingan periode mengikuti panjang rentang yang dipilih, sehingga periode pembanding tidak selalu sama dengan bulan kalender sebelumnya.

> **Catatan**
> Laporan ini tidak menyediakan tombol ekspor. Untuk arsip berkala, aktifkan pengiriman ringkasan melalui email pada **Settings → Laporan Otomatis**.
