---
title: Katalog Produk
description: Mengelola kategori, menambah produk, mengatur varian dan satuan, serta mengubah status produk di katalog Velto POS.
category: produk
order: 1
updated: '2026-11-25'
source: 'user-manual/source/06-katalog-produk-dan-kategori.md'
screenshots:
  - 17-products-catalog.png
  - 18-products-create.png
  - 19-categories-modal.png
keywords:
  - produk
  - katalog
  - kategori
  - varian
  - sku
  - harga
related:
  - stok-dan-transfer
  - bahan-baku-dan-resep
  - terminal-pos
---

Modul **Products** (`/admin/products`) adalah pusat pengelolaan seluruh barang, menu, dan layanan jasa yang dijual di terminal POS. Sistem mendukung produk tanpa varian maupun produk multi-varian, pengelompokan kategori, dan dua tipe katalog: **Direct** dan **Recipe**.

## Hak akses dan prasyarat

- **Hak akses**: Super Admin, Manager, dan Supervisor. Kasir tidak dapat mengubah katalog.
- **Prasyarat**: kategori sebaiknya disiapkan lebih dulu. Untuk produk bertipe **Recipe**, fitur HPP harus aktif dan bahan baku sudah terdaftar.

## Memahami tipe produk

1. **Direct (`direct`)** — produk jadi yang stoknya berkurang langsung per unit setiap kali terjual, misalnya air mineral, pastry titipan, baju, atau sparepart. Stok dikelola di **Stock Levels** (`/admin/inventory`).
2. **Recipe (`recipe`)** — produk racikan yang tidak memiliki stok manual tersendiri. Ketersediaan porsinya dihitung otomatis dari kecukupan stok bahan baku penyusunnya, misalnya *Kopi Susu Gula Aren* yang membutuhkan biji kopi, susu, dan gula aren.

> **Penting**
> Stok produk bertipe **Recipe** tidak diisi manual. Jika angka stok di POS menunjukkan `0`, periksa resep varian dan stok bahan baku pada outlet terkait.

## Mengelola kategori produk

1. Buka menu **Products** (`/admin/products`).
2. Klik **Manage Categories** di kanan atas halaman (atau buka `/admin/categories`).
3. Pada modal **Category Management**, ketik nama kategori baru lalu klik tombol tambah, atau gunakan tombol edit/hapus pada daftar kategori yang ada.

<figure class="doc-figure">
  <img src="/images/docs/pos/19-categories-modal.webp" alt="Modal Category Management untuk menambah, mengubah, dan menghapus kategori produk" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 6.1 — Pengelolaan kategori produk melalui tombol Manage Categories di halaman katalog.</figcaption>
</figure>

Kategori yang masih memiliki produk tidak dapat dihapus sebelum produknya dipindahkan ke kategori lain.

## Menambah produk baru

1. Dari halaman **Product Catalog**, klik **Add Product** (`/admin/products/create`).
2. Lengkapi informasi dasar produk:
   - **Product Name** — nama yang tampil di POS dan struk.
   - **SKU** — kode unik inventaris produk.
   - **Barcode** — kode batang untuk pemindaian scanner; tampil penuh untuk jenis usaha Retail.
   - **Catalog Type** — pilih **Direct** atau **Recipe**.
   - **Categories** — satu atau beberapa kategori untuk mempermudah penyaringan kasir.
   - **Base Unit** — satuan dasar jual, misalnya `Pcs`, `Cup`, atau `Portion`.
   - **Selling Price** dan, bila HPP aktif, **Cost Price**.
   - **Product Image** — foto produk (opsional) agar katalog POS lebih mudah dikenali.
3. **Konfigurasi varian**: aktifkan **Has Variants** bila produk memiliki pilihan ukuran atau rasa, lalu tambahkan nama varian, SKU varian, harga jual, dan modalnya. Untuk bisnis **Retail** tanpa varian ganda, Anda dapat menambahkan konversi **Multi-Unit** seperti *Pack* atau *Karton* beserta faktor konversinya.
4. Klik simpan untuk menerbitkan produk ke katalog aktif.

<figure class="doc-figure">
  <img src="/images/docs/pos/18-products-create.webp" alt="Formulir pembuatan produk baru dengan kolom nama, SKU, tipe katalog, kategori, satuan, harga, dan varian" width="1440" height="1095" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 6.2 — Formulir pembuatan produk baru beserta pengaturan SKU, tipe katalog, dan varian.</figcaption>
</figure>

## Melihat varian, resep, dan status produk

1. Gunakan tab status di bagian atas katalog: **All Products**, **Active**, **Inactive**, dan **Archived / Trash** bila paket mendukung `has_bulk_management`.
2. Gunakan kolom pencarian serta filter **Category** dan **Type** untuk menemukan produk tertentu.
3. Klik ikon panah (**Expand variants**) di sebelah nama produk untuk menampilkan daftar varian, harga masing-masing, sisa stok, dan tombol **Recipe** untuk produk bertipe *Recipe*.
4. Untuk menghentikan penjualan sementara, ubah status produk menjadi **Inactive** melalui kolom **Status**.
5. Untuk menghapus beberapa produk sekaligus, centang baris produk lalu gunakan **Batch Delete** (fitur paket `has_bulk_management`). Produk di tab **Archived / Trash** dapat dikembalikan dengan **Restore** atau dihapus permanen dengan **Force Delete**.

<figure class="doc-figure">
  <img src="/images/docs/pos/17-products-catalog.webp" alt="Halaman Product Catalog dengan daftar produk, tab status, filter, dan baris varian yang dibuka" width="1440" height="1069" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 6.3 — Halaman Product Catalog dengan baris varian terbuka beserta aksi pengelolaan.</figcaption>
</figure>

## Kendala umum

- **Produk Recipe menampilkan stok `0` di POS** — varian belum memiliki resep, atau salah satu bahan baku penyusunnya habis di cabang terkait.
- **Kolom barcode atau satuan bertingkat tidak berfungsi di POS** — pemindaian barcode hardware dan pilihan unit bertingkat dirancang untuk perusahaan dengan jenis bisnis **Retail**.
- **Sulit mengedit resep produk satu varian** — produk dengan tepat satu varian dapat membuka modal edit ringkas. Untuk mengubah detail varian penuh atau komposisi resep, klik **Recipe** pada varian atau buka `/admin/products/{id}/edit`.
