---
title: Open Bill (F&B)
description: Menyimpan pesanan meja sebagai tagihan terbuka, melanjutkan draft, dan membatalkan draft pada bisnis F&B.
category: pos
order: 3
updated: '2026-11-25'
source: 'user-manual/source/09-operasional-pos-dan-checkout.md §9.3–9.4'
screenshots:
  - 29-pos-open-bill-modal.png
keywords:
  - open bill
  - draft
  - fnb
  - meja
  - reservasi stok
related:
  - terminal-pos
  - checkout-dan-pembayaran
  - katalog-produk
---

**Open Bill** memungkinkan kasir menyimpan pesanan yang belum dibayar sebagai tagihan terbuka. Fitur ini hanya tersedia untuk perusahaan dengan jenis bisnis **F&B (`fnb`)**; tombol **Open Bills** tidak muncul pada jenis bisnis lain.

## Menyimpan pesanan sebagai Open Bill

1. Tambahkan item ke keranjang seperti transaksi biasa.
2. Klik **Open Bill** di bagian bawah panel keranjang.
3. Pesanan tersimpan dengan status `draft`, dan **stok produk maupun bahan baku otomatis direservasi** agar tidak terjual ke pelanggan lain.
4. Ulangi untuk meja atau pelanggan lain sesuai kebutuhan.

## Melanjutkan atau membatalkan draft

1. Klik **Open Bills** di bagian atas terminal POS.
2. Pada daftar tagihan terbuka, pilih salah satu tindakan:
   - **Lanjutkan** — memuat kembali isi draft ke keranjang aktif untuk ditambah pesanan atau dibayar.
   - **Hapus** — membatalkan draft dan mengembalikan reservasi stok ke outlet.

<figure class="doc-figure">
  <img src="/images/docs/pos/29-pos-open-bill-modal.webp" alt="Modal daftar Open Bills dengan tagihan meja yang masih berjalan beserta aksi lanjutkan atau hapus" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.3 — Daftar Open Bills / draft pesanan yang sedang berjalan pada bisnis F&B.</figcaption>
</figure>

## Menyelesaikan pembayaran draft

Setelah draft dimuat ke keranjang, lanjutkan seperti transaksi normal melalui **Bayar**. Reservasi stok berubah menjadi pengurangan stok final saat pembayaran diselesaikan.

> **Penting**
> Simpan pesanan saat ini sebagai **Open Bill** sebelum memuat draft pelanggan lain. Memuat draft lain tanpa menyimpan dapat menimpa keranjang aktif.

## Hubungan dengan shift dan laporan

- Draft yang belum dibayar tidak dihitung sebagai penjualan pada laporan keuangan.
- Reservasi stok draft tetap terlihat pada *Movement History Log* sehingga mutasi stok dapat ditelusuri.
- Jika draft dihapus, stok yang sebelumnya direservasi dikembalikan ke outlet.

## Kendala umum

- **Tombol `Open Bills` tidak muncul** — pastikan jenis bisnis perusahaan adalah `fnb`. Jenis bisnis lain tidak memiliki fitur ini.
- **Stok terlihat berkurang padahal belum ada pembayaran** — hal ini normal; stok sedang direservasi oleh draft. Hapus draft bila pesanan batal.
- **Draft tidak ditemukan di outlet lain** — draft terikat pada outlet tempat pesanan dibuat.
