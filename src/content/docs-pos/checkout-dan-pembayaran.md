---
title: Checkout & Pembayaran
description: Langkah mengonfirmasi pembayaran di POS, memakai kupon dan poin loyalitas, serta memilih metode tunai, transfer bank, QRIS, atau gateway Tripay.
category: pos
order: 2
updated: '2026-11-25'
source: 'user-manual/source/09-operasional-pos-dan-checkout.md §9.5'
screenshots:
  - 30-pos-checkout-cash.png
  - 31-pos-checkout-qris.png
keywords:
  - checkout
  - pembayaran
  - tunai
  - transfer
  - qris
  - tripay
  - kupon
  - poin
related:
  - terminal-pos
  - struk-dan-cetak
  - pembayaran-pajak-dan-laporan-otomatis
---

Setelah item masuk ke keranjang, klik **Bayar** di kanan bawah untuk membuka modal **Konfirmasi Pembayaran**. Modal ini menampilkan total tagihan, pilihan metode bayar, serta kolom tambahan seperti kupon dan penukaran poin.

<figure class="doc-figure">
  <img src="/images/docs/pos/30-pos-checkout-cash.webp" alt="Modal konfirmasi pembayaran tunai dengan total tagihan, pilihan metode bayar, nominal cepat, dan tombol konfirmasi" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.4 — Modal Konfirmasi Pembayaran: total tagihan, pilihan metode bayar, dan tombol konfirmasi.</figcaption>
</figure>

## Opsi tambahan sebelum membayar

- **Kode kupon / promo** — masukkan kode pada kolom promo lalu klik **Pakai** untuk memotong total belanja.
- **Tukar poin loyalitas** — bila program loyalitas dan penukaran poin aktif serta pelanggan member memiliki poin memenuhi syarat minimum (`min_redemption`), poin dapat ditukar sebagai potongan harga.
- **Informasi tambahan vertikal jasa** — untuk Barbershop/Salon, Laundry, Car Wash, Bengkel, atau Electronic Service, lengkapi kolom wajib yang muncul, misalnya staf pelaksana, berat cucian (kg), nomor plat, atau keluhan perangkat.

## Memilih metode pembayaran

### 1. Tunai

1. Masukkan nominal uang yang diserahkan pelanggan, atau klik nominal cepat (`10K`, `20K`, `50K`, `100K`, atau **Uang Pas**).
2. Sistem menghitung **Kembalian** secara real-time.
3. Klik **Konfirmasi & Bayar**.

> **Penting**
> Nominal tunai harus lebih besar atau sama dengan **Total Yang Harus Dibayar**. Bila kurang, sistem menolak dan menampilkan pesan peringatan.

### 2. Transfer bank

Modal menampilkan daftar rekening bank aktif outlet beserta tombol salin nomor rekening. Pastikan dana sudah diterima, lalu klik **Konfirmasi & Bayar**.

### 3. QRIS manual

Tersedia bila diaktifkan pada **Settings → Pembayaran & Gateway**. Saat dipilih, sistem menghasilkan payload QRIS dinamis sesuai total tagihan untuk verifikasi pembayaran manual oleh kasir.

<figure class="doc-figure">
  <img src="/images/docs/pos/31-pos-checkout-qris.webp" alt="Pemilihan metode pembayaran QRIS manual pada modal checkout kasir dengan payload QRIS dinamis" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.5 — Pemilihan metode pembayaran QRIS Manual pada layar checkout kasir.</figcaption>
</figure>

> **Catatan**
> Modal POS saat ini menampilkan ikon QR statis beserta string payload teks, bukan matriks QR yang dapat dipindai langsung dari layar. Gunakan gambar QRIS resmi toko atau perangkat pendukung untuk menampilkan kode kepada pelanggan.

### 4. Payment gateway (Tripay)

Tersedia bila kredensial Tripay diaktifkan pada **Settings**. Pilih kanal pembayaran Tripay yang diinginkan—virtual account, QRIS, atau e-wallet—lalu kirim pesanan. Pelanggan menyelesaikan pembayaran melalui halaman Tripay, dan kasir dapat memantau status lunasnya dari detail transaksi.

## Kanal pembayaran yang tersedia

Modal checkout saat ini menampilkan empat kanal: **Tunai**, **Transfer Bank**, **QRIS**, dan **Gateway (Tripay)**. Antarmuka pembayaran terpisah (*split payment*) maupun tombol kartu debit/kredit belum diaktifkan pada grid pembayaran.

## Setelah pembayaran berhasil

Dialog **Transaksi Berhasil** menampilkan nomor faktur, total akhir, jumlah diterima, dan kembalian, beserta pilihan mencetak struk atau mengirim struk digital. Lanjutkan ke [Struk & Cetak](/docs/pos/struk-dan-cetak/).
