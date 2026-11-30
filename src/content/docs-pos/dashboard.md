---
title: Dashboard
description: Arti kartu KPI, panel Applications & Tools, dashboard kasir, dan Command Center pada Velto POS.
category: dashboard
order: 1
updated: '2026-11-25'
source: 'user-manual/source/03-dashboard-dan-navigasi.md §3.3–3.5'
screenshots:
  - 04-dashboard-owner.png
  - 05-dashboard-cashier.png
keywords:
  - dashboard
  - kpi
  - net sales
  - shift
  - command center
related:
  - navigasi-antarmuka
  - laporan-keuangan
---

Dashboard (`/dashboard`) adalah halaman pertama setelah login. Isinya menyesuaikan peran: pengelola toko melihat ringkasan operasional dan peluncur modul, sedangkan kasir melihat status shift serta transaksi terakhirnya.

## Dashboard pengelola toko

<figure class="doc-figure">
  <img src="/images/docs/pos/04-dashboard-owner.webp" alt="Merchant dashboard untuk Owner atau Super Admin dengan kartu KPI harian dan panel Applications and Tools" width="1440" height="1436" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 3.1 — Merchant Dashboard untuk Owner / Super Admin lengkap dengan KPI dan App Launcher.</figcaption>
</figure>

### Area utama dashboard

1. **Menu navigasi sidebar** — akses cepat ke modul inti toko sesuai hak akses peran.
2. **Tombol cepat `Open POS`** — pintasan menuju antarmuka kasir di outlet aktif.
3. **Kartu ringkasan KPI harian**:
   - **Today’s Net Sales**: total penjualan bersih hari ini (penjualan kotor dikurangi refund) beserta jumlah transaksi.
   - **Register Shifts**: jumlah shift kasir berstatus *Active* saat ini beserta durasinya.
   - **Today’s Refunds**: total nominal transaksi refund hari ini.
   - **Active Outlet**: nama cabang aktif beserta nama perusahaan dan jenis bisnis.
4. **Panel `Applications & Tools`** — kumpulan ubin aplikasi yang dikelompokkan ke kategori *Sales & Cashier*, *Dashboard & Analytics*, *Finance & Accounting*, *Staff & HR Management*, *Inventory & Catalog*, *CRM & Marketing*, serta *System & Support*. Jumlah modul yang tampil mengikuti peran dan fitur paket.

> **Tips**
> Angka pada kartu KPI mengikuti outlet aktif dan hari berjalan. Jika angka terlihat tidak sesuai, periksa outlet yang sedang dipilih sebelum menelusuri data lain.

## Dashboard kasir

<figure class="doc-figure">
  <img src="/images/docs/pos/05-dashboard-cashier.webp" alt="Cashier workspace menampilkan status shift aktif, kas awal, dan lima transaksi terakhir kasir" width="1440" height="946" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 3.2 — Cashier Workspace menampilkan status shift aktif, kas awal, dan lima transaksi terakhir kasir.</figcaption>
</figure>

Kasir melihat tata letak yang lebih ringkas:

- **KPI pribadi**: **My Sales Today**, **My Shift Status** (*Active* / *No Shift*), **Avg Transaction** (rata-rata nilai per nota), dan **Active Outlet**.
- **Kartu `Current Shift Operational Status`**:
  - Bila belum ada shift terbuka, muncul tombol hijau **Open Shift Now** untuk menginput modal awal laci.
  - Bila shift aktif, tampil **Opening Time**, **Opening Drawer Cash**, **Current Duration**, tombol **Open POS Terminal** (`/pos`), dan tombol **Close Shift** (`/shift/close`).
- **Daftar `Recent Transactions`**: lima transaksi terakhir kasir pada hari ini, lengkap dengan tombol **Receipt** untuk melihat detail atau mencetak ulang nota.

## Command Center

Selain dashboard utama, peran **Super Admin** dan **Manager** dapat membuka **Command Center** melalui *Applications & Tools → Dashboard & Analytics → Command Center* (`/admin/dashboard/command-center`). Halaman ini menyajikan pantauan operasional langsung bergaya papan kontrol beserta tombol **Cash In / Cash Out** untuk mencatat uang masuk atau keluar manual pada laci kasir shift berjalan.

> **Catatan**
> Pencatatan kas masuk/keluar manual saat ini hanya tersedia melalui Command Center, bukan dari halaman Shift atau terminal POS.
