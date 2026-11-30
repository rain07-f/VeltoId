---
title: Pelanggan & Loyalitas
description: Mengelola direktori pelanggan, mengatur poin reward, dan membaca laporan loyalitas pada Velto POS.
category: pelanggan
order: 1
updated: '2026-11-25'
source: 'user-manual/source/12-pelanggan-loyalitas-dan-pengeluaran.md §12.2–12.3'
screenshots:
  - 43-customers-list.png
  - 44-customers-loyalty-modal.png
  - 45-loyalty-report.png
keywords:
  - pelanggan
  - customer
  - loyalitas
  - poin
  - membership
  - reward
related:
  - checkout-dan-pembayaran
  - laporan-keuangan
  - troubleshooting
---

Bab ini mencakup pengelolaan basis data pelanggan dan skema pengumpulan poin loyalitas, termasuk pemantauan level membership.

## Hak akses dan prasyarat

- **Direktori pelanggan**: khusus **Super Admin** dan paket dengan fitur `has_customer_list`. Penambahan pelanggan dibatasi kuota `max_customers`.
- **Laporan loyalitas**: khusus **Super Admin** dan paket dengan fitur `has_loyalty_report`.
- Akses menu: sidebar **Customers** atau *Dashboard → CRM & Marketing → Customers*.

## Mengelola data pelanggan

1. Buka menu **Customers** (`/admin/customers`).
2. Kartu statistik di bagian atas menampilkan **Total Patrons**, **Premium Members**, dan rata-rata belanja pelanggan (**Avg LTV**).
3. Klik **Add New Customer** untuk mendaftarkan pelanggan baru: nama, nomor telepon, email, alamat, dan level membership awal bila diinginkan.
4. Gunakan filter untuk mencari pelanggan berdasarkan nama/telepon/email, status keaktifan, tier level (*Regular, Silver, Gold, Platinum*), serta rentang poin.
5. Pada kolom aksi setiap baris, edit data pelanggan atau arsipkan data (*Delete*).

<figure class="doc-figure">
  <img src="/images/docs/pos/43-customers-list.webp" alt="Halaman Customer Intelligence dengan statistik pelanggan, level membership, saldo poin, dan total belanja" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 12.1 — Halaman Customer Intelligence dengan statistik pelanggan, level membership, dan saldo poin.</figcaption>
</figure>

## Mengonfigurasi poin reward

1. Pada halaman **Customers**, klik **Configure Rewards** di kanan atas.
2. Atur parameter berikut:
   - Toggle **Loyalty Program** dan **Point Redemption** (penukaran poin menjadi diskon di POS).
   - **Points per Purchase** — nilai belanja yang menghasilkan poin.
   - **Points to Currency Ratio** — nilai tukar Rupiah per 1 poin saat ditukar di kasir (misalnya `100` berarti 1 poin = potongan Rp 100).
   - **Min Redemption Points** — jumlah poin minimal sebelum member bisa menukar poin.
   - **Points Expiry (Months)** — masa kedaluwarsa poin dalam bulan.
   - **Level membership** — ubah batas poin minimum (`min_points`) dan deskripsi keuntungan (`benefit`) untuk tier *Regular, Silver, Gold, Platinum*.
3. Simpan perubahan.

<figure class="doc-figure">
  <img src="/images/docs/pos/44-customers-loyalty-modal.webp" alt="Modal Configure Rewards untuk mengatur rasio poin belanja, penukaran poin di POS, kedaluwarsa, dan syarat level member" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 12.2 — Modal Configure Rewards untuk mengatur rasio poin dan syarat level member.</figcaption>
</figure>

> **Catatan**
> Modal **Configure Rewards** hanya memungkinkan pengeditan parameter pada level membership yang sudah tersedia. Antarmuka untuk menambah atau menghapus nama tier baru belum disediakan pada halaman pengaturan ini.

## Memakai pelanggan dan poin di kasir

- Pilih pelanggan pada panel keranjang POS melalui pemilih **Walk-in Customer**.
- Pada modal pembayaran, tukar poin bila pelanggan memenuhi syarat minimum penukaran.
- Poin yang diperoleh dari transaksi mengikuti **Points per Purchase** dan ditambahkan setelah pembayaran selesai.

## Laporan loyalitas

1. Buka `/admin/loyalty/report` (*Dashboard → CRM & Marketing → Loyalty*).
2. Pilih **Dari Tanggal** dan **Sampai Tanggal**, lalu klik **Apply Filter**.
3. Tinjau metrik **Points Issued**, **Level Upgrades**, dan **Tracked Patrons**, beserta distribusi pelanggan per level, daftar pelanggan berpoin tertinggi (*Top Customers*), dan riwayat kenaikan tier otomatis.
4. Klik **Manage Discounts** untuk meninjau daftar aturan promo atau kupon yang terdaftar.

<figure class="doc-figure">
  <img src="/images/docs/pos/45-loyalty-report.webp" alt="Laporan loyalitas dan membership dengan metrik poin, distribusi level, daftar pelanggan teratas, dan riwayat kenaikan tier" width="1440" height="1035" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 12.3 — Laporan analisis program loyalitas beserta tautan daftar promo toko.</figcaption>
</figure>

## Batasan yang perlu diketahui

- **Manage Discounts bersifat hanya-baca** — daftar promo yang tampil belum menyediakan formulir untuk menambah, mengubah, atau menghapus kode promo dari antarmuka.
- **Ekspor laporan loyalitas belum tersedia** — tombol unduh belum ada pada antarmuka laporan.
- **Tier membership** hanya dapat diubah parameternya, bukan ditambah atau dihapus.

## Kendala umum

- **Pelanggan tidak dapat ditambahkan** — periksa kuota `max_customers` pada paket langganan.
- **Poin tidak bisa ditukar di kasir** — pastikan **Point Redemption** aktif, pelanggan memiliki poin di atas **Min Redemption Points**, dan pelanggan sudah dipilih pada keranjang.
- **Menu Customers tidak muncul** — periksa peran akun (khusus Super Admin) dan fitur `has_customer_list`.
