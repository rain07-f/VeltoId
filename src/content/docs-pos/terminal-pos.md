---
title: Terminal POS
description: Mengenal area kerja kasir, memilih produk dan varian, mengatur keranjang, menautkan pelanggan, dan menambahkan catatan pesanan.
category: pos
order: 1
updated: '2026-11-25'
source: 'user-manual/source/09-operasional-pos-dan-checkout.md §9.1–9.4'
screenshots:
  - 27-pos-terminal.png
  - 28-pos-variant-modal.png
keywords:
  - pos
  - kasir
  - terminal
  - keranjang
  - varian
  - barcode
related:
  - checkout-dan-pembayaran
  - open-bill-fnb
  - buka-pantau-tutup-shift
---

Layar **Point of Sale** (`/pos`) adalah antarmuka utama kasir: memilih produk atau memindai barcode, mengatur varian dan satuan, menautkan member dan poin loyalitas, menerima pembayaran tunai maupun digital, hingga mencetak struk.

## Hak akses dan prasyarat

- **Hak akses**: semua peran operasional toko — Cashier, Supervisor, Manager, dan Super Admin.
- **Prasyarat**:
  - **Kasir wajib membuka shift aktif** terlebih dahulu (`/shift/open` atau modal di dashboard). Tanpa shift, sistem mengarahkan kasir ke formulir buka shift sebelum dapat masuk ke `/pos`.
  - Peran Super Admin, Manager, dan Supervisor dapat membuka POS tanpa membuka shift.
  - Produk aktif tersedia di outlet terkait dengan stok yang mencukupi.

## Mengenal area kerja terminal POS

<figure class="doc-figure">
  <img src="/images/docs/pos/27-pos-terminal.webp" alt="Terminal kasir POS dengan katalog produk di sebelah kiri dan panel keranjang belanja di sebelah kanan" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.1 — Terminal Kasir POS dengan katalog produk di kiri dan panel keranjang di kanan.</figcaption>
</figure>

Bagian penting pada layar:

- **Pencarian produk dan filter kategori** — ketik nama produk atau SKU, pindai dengan **Barcode Scanner** (khusus Retail atau pencarian cepat), lalu klik pil kategori untuk menyaring. Tersedia pula tombol ubah tampilan Grid/List.
- **Tombol `Open Bills` (khusus F&B)** — menampilkan daftar tagihan sementara yang masih berjalan untuk dilanjutkan atau dibayar. Tombol hanya tampil bila jenis bisnis `fnb`.
- **Kartu katalog produk** — menampilkan foto/ikon, nama, harga dasar, dan badge sisa stok di outlet aktif. Produk dengan stok `0` tidak dapat ditambahkan ke keranjang.
- **Panel keranjang dan tombol `Bayar`** — memuat rincian item, tombol **+ / -** kuantitas, pemilih **Pelanggan (Walk-in / Member)**, catatan pesanan, ringkasan subtotal + PPN, tombol **Open Bill**, dan tombol **Bayar**. Keranjang tersimpan otomatis di browser lokal sehingga aman bila halaman tidak sengaja dimuat ulang.

## Memilih produk dan varian

1. Klik kartu produk pada katalog kiri.
2. Jika produk tidak memiliki varian ganda, item langsung masuk ke keranjang kanan.
3. Jika produk memiliki beberapa varian, muncul modal **Pilih Varian**. Pilih varian yang diinginkan—pada bisnis **Retail** Anda juga dapat memilih satuan bertingkat (*Product Unit*) bila tersedia—atur kuantitas, lalu klik **Tambah ke Keranjang**.

<figure class="doc-figure">
  <img src="/images/docs/pos/28-pos-variant-modal.webp" alt="Modal pemilihan varian produk dengan daftar ukuran atau rasa sebelum item masuk ke keranjang" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.2 — Modal pemilihan varian ukuran/rasa sebelum item dimasukkan ke keranjang.</figcaption>
</figure>

## Menyesuaikan keranjang

- Gunakan tombol **+ / -** pada baris item untuk menambah atau mengurangi kuantitas.
- Periksa ringkasan **subtotal**, **pajak PPN**, dan **total** di bagian bawah keranjang sebelum melanjutkan.
- Hapus item yang tidak jadi dipesan langsung dari baris keranjang.

> **Tips**
> Untuk pesanan dengan banyak item, gunakan kolom pencarian alih-alih menggulir katalog. Pada bisnis Retail, pemindai barcode akan langsung menambahkan produk yang cocok.

## Menambahkan pelanggan dan catatan (opsional)

1. Klik bagian **Walk-in Customer** di panel keranjang untuk mencari pelanggan member berdasarkan nama atau nomor HP, atau mendaftarkan pelanggan baru secara cepat.
2. Masukkan catatan khusus transaksi—misalnya nomor meja atau permintaan “Es sedikit”—pada kolom catatan pesanan.
3. Catatan dan data pelanggan akan tampil pada struk dan detail transaksi.

> **Catatan**
> Penukaran poin loyalitas dan pemakaian kupon dilakukan pada modal pembayaran, bukan pada panel keranjang. Lihat [Checkout & Pembayaran](/docs/pos/checkout-dan-pembayaran/).

## Menyimpan pesanan meja (F&B)

Bila pelanggan memesan dulu dan membayar setelah selesai, simpan keranjang sebagai **Open Bill**. Stok produk dan bahan baku direservasi otomatis agar tidak terjual ke pelanggan lain. Prosedur lengkapnya ada di [Open Bill (F&B)](/docs/pos/open-bill-fnb/).

## Kendala umum

- **Kasir tidak bisa membuka `/pos`** — pastikan shift aktif sudah dibuka untuk cabang tempat kasir bertugas.
- **Produk tidak muncul atau berlabel `0`** — periksa status produk (aktif), stok outlet aktif, dan—untuk produk resep—kecukupan bahan baku.
- **Keranjang kosong setelah memuat draft lain** — simpan pesanan saat ini dengan **Open Bill** sebelum memuat draft pelanggan lain agar tidak tertimpa.
- **Pesanan tidak bisa dibayar karena uang kurang** — nominal tunai harus lebih besar atau sama dengan total tagihan.
