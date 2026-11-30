---
title: Stok & Transfer
description: Memantau status stok per outlet, menyesuaikan stok masuk/keluar, mengatur batas minimum, memindahkan stok antar cabang, dan membaca riwayat mutasi.
category: inventaris
order: 1
updated: '2026-11-25'
source: 'user-manual/source/07-inventaris-dan-transfer-stok.md'
screenshots:
  - 20-inventory-products.png
  - 21-inventory-adjust-modal.png
  - 22-inventory-transfer-modal.png
  - 23-inventory-movements.png
keywords:
  - stok
  - inventaris
  - stock opname
  - transfer stok
  - mutasi
  - safety threshold
related:
  - katalog-produk
  - bahan-baku-dan-resep
  - laporan-keuangan
---

Menu **Stock Levels** (`/admin/inventory`) menyediakan pantauan persediaan per cabang. Dari halaman ini pengelola toko dapat melihat stok kritis, melakukan penyesuaian stok masuk atau keluar, menetapkan batas peringatan stok minimum, memindahkan stok antar cabang, dan meninjau jejak mutasi persediaan.

## Hak akses dan prasyarat

- **Hak akses**: Super Admin, Manager, dan Supervisor.
- **Prasyarat**: produk dan outlet sudah dibuat. **Transfer Stock** membutuhkan minimal dua outlet aktif dan fitur paket `has_stock_transfer`. Tab **Material Stocks** membutuhkan fitur `has_hpp`.

## Memantau status stok per outlet

1. Buka menu **Stock Levels** (`/admin/inventory`).
2. Pilih cabang melalui dropdown **Outlet** di bagian atas.
3. Periksa kartu ringkasan dan indikator warna pada tabel **Product Stocks**:
   - **Healthy** (hijau) — stok aman di atas batas minimum.
   - **Low Stock / Critical** (kuning/oranye) — stok mendekati atau di bawah *Safety Threshold*.
   - **Out of Stock** (merah) — stok `0`; produk *Direct* dengan stok 0 tidak dapat dijual di POS.
4. Untuk produk bertipe **Recipe**, ketersediaan dihitung dinamis dari stok bahan baku terendah pada cabang tersebut.

<figure class="doc-figure">
  <img src="/images/docs/pos/20-inventory-products.webp" alt="Halaman Inventory and Stocks menampilkan jumlah stok, prediksi hari tersisa, status kesehatan stok, dan aksi penyesuaian" width="1440" height="942" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 7.1 — Halaman Inventory & Stocks dengan status kesehatan stok dan aksi penyesuaian.</figcaption>
</figure>

## Penyesuaian stok masuk atau keluar

Gunakan penyesuaian untuk menambah stok dari supplier (*Stock In*), mencatat barang rusak atau hilang (*Stock Out*), atau memasukkan hasil *stock opname*.

1. Pada baris produk yang ingin disesuaikan, klik **Adjust**.
2. Pada modal **Stock Adjustment**:
   - Pilih tipe pergerakan: **Stock In (+)** untuk menambah atau **Stock Out (-)** untuk mengurangi.
   - Masukkan **Quantity** jumlah penyesuaian.
   - Isi **Reason / Note**, misalnya “Penambahan stok supplier pagi” atau “Barang rusak kemasan”.
3. Klik simpan. Saldo stok cabang langsung diperbarui dan tercatat di riwayat mutasi.

<figure class="doc-figure">
  <img src="/images/docs/pos/21-inventory-adjust-modal.webp" alt="Modal Adjust Stock untuk memilih tipe pergerakan, jumlah, dan alasan penyesuaian stok" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 7.2 — Modal Adjust Stock untuk mencatat penambahan atau pengurangan kuantitas beserta alasannya.</figcaption>
</figure>

> **Tips**
> Selalu isi alasan penyesuaian. Catatan ini muncul di *Movement History Log* dan menjadi bukti saat stok perlu diaudit.

## Mengatur batas stok minimum

1. Klik ikon pengaturan batas minimum (**Threshold**) pada baris produk yang dituju.
2. Masukkan angka batas stok aman (`min_stock`, default sistem `10`). Jika stok menyentuh angka tersebut atau lebih rendah, status produk berubah menjadi **Low Stock / Critical**.
3. Simpan perubahan.

> **Catatan**
> Tombol pengaturan threshold pada antarmuka React tersedia untuk tab **Product Stocks**.

## Transfer stok antar outlet

1. Pastikan paket memiliki fitur `has_stock_transfer` dan toko memiliki minimal dua outlet aktif.
2. Klik **Transfer Stock** di kanan atas halaman `/admin/inventory`.
3. Pada modal transfer:
   - Pilih **From Outlet** (cabang pengirim) dan **To Outlet** (cabang penerima).
   - Pilih produk atau varian yang dipindahkan, lalu masukkan **Quantity**.
   - *(Opsional)* Tambahkan **Note** pengiriman.
4. Klik kirim. Sistem memotong stok cabang pengirim, menambah stok cabang tujuan, dan membuat catatan referensi `TRF-...` pada kedua cabang secara atomik.

<figure class="doc-figure">
  <img src="/images/docs/pos/22-inventory-transfer-modal.webp" alt="Modal Transfer Stock dengan pilihan outlet asal, outlet tujuan, produk, jumlah, dan catatan" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 7.3 — Modal Transfer Stock untuk memindahkan stok barang jadi antar cabang secara atomik.</figcaption>
</figure>

## Melihat riwayat pergerakan stok

1. Klik tab **Movement History Log** untuk memeriksa seluruh pergerakan stok: transaksi penjualan POS, draft open bill, penyesuaian manual, refund, dan transfer antar cabang.
2. Untuk melihat stok bahan baku mentah pada cabang aktif, klik tab **Material Stocks** (tersedia bila paket mengaktifkan HPP).

<figure class="doc-figure">
  <img src="/images/docs/pos/23-inventory-movements.webp" alt="Tab Movement History Log dengan jenis transaksi, perubahan kuantitas, dan referensi faktur" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 7.4 — Log pergerakan mutasi stok beserta jenis transaksi dan referensi faktur.</figcaption>
</figure>

## Hasil yang diharapkan

Setiap penyesuaian, transfer, penjualan, dan pembatalan transaksi tercatat pada `stock_movements`, sehingga mutasi stok dapat diaudit per outlet.

## Kendala umum

- **Tombol `Transfer Stock` tidak terlihat** — pastikan paket memiliki fitur `has_stock_transfer` dan terdapat lebih dari satu cabang aktif.
- **Transfer ditolak** — sistem menolak transfer bila kuantitas melebihi sisa stok di cabang asal (*From Outlet*).
- **Stok produk Recipe tidak berubah setelah penyesuaian** — penyesuaian dilakukan pada bahan baku (menu **Materials**), bukan pada produk resep.
