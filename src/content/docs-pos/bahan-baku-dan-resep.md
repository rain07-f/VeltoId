---
title: Bahan Baku & Resep (HPP)
description: Mengelola bahan baku, mencatat pembelian restock, menyusun resep per varian, dan memahami pengurangan stok otomatis di POS.
category: inventaris
order: 2
updated: '2026-11-25'
source: 'user-manual/source/08-bahan-baku-dan-resep.md'
screenshots:
  - 24-materials-catalog.png
  - 25-materials-purchase-modal.png
  - 26-recipes-builder.png
keywords:
  - hpp
  - bahan baku
  - resep
  - bom
  - restock
  - cogs
related:
  - katalog-produk
  - stok-dan-transfer
  - laporan-keuangan
---

Untuk usaha yang meracik bahan mentah menjadi produk siap jual, Velto POS menyediakan modul **Materials (HPP)** (`/admin/materials`) dan **Recipe Builder** (`/admin/variants/{variant}/recipe`). Modul ini mengelola persediaan bahan mentah, mencatat pembelian grosir, menghitung biaya modal (HPP/COGS), dan memotong stok bahan baku setiap kali produk terjual.

## Hak akses dan prasyarat

- **Hak akses**: Super Admin, Manager, dan Supervisor.
- **Prasyarat**:
  1. Paket langganan mendukung fitur **HPP** (`has_hpp`).
  2. **Aktifkan pelacakan HPP (Harga Pokok Penjualan) & Bahan Baku** diaktifkan pada **Settings → Umum & Profil**.
  3. Untuk pintasan di dashboard, jenis bisnis harus mendukung tampilan bahan baku (`fnb`, `retail`, atau `others`). Pengelola juga dapat menekan **Raw Materials** dari halaman `/admin/inventory`.

## Menambahkan master bahan baku

1. Buka **Raw Materials & Purchasing** (`/admin/materials`) melalui dashboard atau tombol **Raw Materials** di Inventory.
2. Pilih outlet di bagian atas bila ingin melihat stok cabang tertentu.
3. Klik **Add Material**.
4. Lengkapi rincian:
   - **Name** — nama bahan baku, misalnya *Biji Kopi Arabika Gayo*.
   - **SKU** — kode unik bahan baku.
   - **Base Unit** — satuan terkecil yang dipakai dalam resep (`gram`, `ml`, `pcs`).
   - **Purchase Unit** — satuan besar saat berbelanja ke supplier (`kg`, `liter`, `botol`, `karton`).
   - **Conversion Ratio** — pengali dari 1 *Purchase Unit* ke *Base Unit*, misalnya `1000` untuk 1 kg = 1.000 gram.
5. Simpan bahan baku.

<figure class="doc-figure">
  <img src="/images/docs/pos/24-materials-catalog.webp" alt="Daftar bahan baku menampilkan stok per cabang, rasio konversi satuan, dan aksi restock" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 8.1 — Daftar Bahan Baku dengan stok per cabang, rasio konversi, dan aksi restock.</figcaption>
</figure>

## Mencatat pembelian atau restock

1. Pada baris bahan baku yang ingin ditambah, klik **Restock**.
2. Pada modal pembelian:
   - Masukkan **Purchase Quantity** dalam satuan beli, misalnya `10` untuk 10 kg. Sistem mengonversi otomatis ke satuan dasar (`10.000 gram`).
   - Masukkan **Total Cost** pembelian dalam Rupiah; nilai harus lebih dari 0 pada formulir.
   - *(Opsional)* Isi catatan supplier atau nomor nota pada kolom **Note**.
3. Simpan. Sistem menambah stok bahan baku pada outlet terpilih, mencatat log pada **Purchasing History Log**, serta memperbarui **Average Cost** dan **Last Purchase Cost** bahan baku tersebut.

<figure class="doc-figure">
  <img src="/images/docs/pos/25-materials-purchase-modal.webp" alt="Modal restock bahan baku dengan kuantitas beli, biaya total pembelian, dan catatan supplier" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 8.2 — Modal Restock Bahan Baku untuk mencatat kuantitas beli dan biaya pembelian.</figcaption>
</figure>

> **Tips**
> Masukkan total biaya pembelian, bukan harga per satuan. Nilai ini menjadi dasar perhitungan modal rata-rata yang dipakai resep.

## Menyusun resep produk (BOM)

Setiap produk bertipe **Recipe** wajib memiliki komposisi resep pada variannya agar stok bahan baku terpotong saat penjualan dan kalkulasi laba kotor akurat.

1. Buka menu **Products** (`/admin/products`).
2. Cari produk bertipe **Recipe**, lalu klik ikon panah (**Expand variants**).
3. Pada varian yang diinginkan, klik **Recipe** untuk membuka **Recipe Builder** (atau buka langsung `/admin/variants/{variant}/recipe`).
4. Pilih metode dasar perhitungan HPP (**Cost Basis**):
   - *Average Cost* — rata-rata tertimbang harga beli.
   - *Latest Cost* — harga pembelian terakhir.
   - *Highest Cost* — harga pembelian tertinggi.
   - *Lowest Cost* — harga pembelian terendah.
5. Cari dan tambahkan setiap bahan baku penyusun beserta jumlah pemakaian (`qty`) dan satuannya (`gram`/`ml`).
6. Perhatikan indikator **Estimated HPP / COGS** dan **Profit Margin** yang dihitung langsung di layar.
7. Simpan resep.

<figure class="doc-figure">
  <img src="/images/docs/pos/26-recipes-builder.webp" alt="Recipe Builder untuk menyusun komposisi bahan baku, memilih basis biaya HPP, dan meninjau estimasi margin" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 8.3 — Recipe Builder untuk menyusun komposisi bahan baku dan meninjau estimasi margin.</figcaption>
</figure>

## Cara kerja pengurangan otomatis di POS

- Saat kasir menjual `2` gelas *Kopi Susu Gula Aren (Large)* dengan resep `24 g` kopi + `200 ml` susu + `45 ml` gula aren per gelas, sistem mengurangi stok outlet sebesar `48 g` kopi, `400 ml` susu, dan `90 ml` gula aren secara atomik ketika pembayaran diselesaikan—atau mereservasinya saat pesanan disimpan sebagai **Open Bill**.
- Apabila pesanan dibatalkan melalui **Refund / Void**, seluruh porsi bahan baku dikembalikan ke stok cabang secara otomatis.

## Kendala umum

- **Bahan baku tidak dapat dihapus** — bahan baku masih terhubung dengan resep varian. Lepaskan dari resep terkait sebelum menghapus.
- **Stok varian resep di POS menunjukkan `0`** — pastikan stok bahan baku pada outlet yang dipakai kasir cukup untuk minimal satu porsi resep.
- **Menu Materials tidak muncul** — periksa fitur `has_hpp` pada paket dan pastikan pelacakan HPP diaktifkan di **Settings → Umum & Profil**.
