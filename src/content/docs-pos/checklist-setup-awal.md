---
title: Checklist Setup Awal
description: Urutan persiapan outlet, pajak, pembayaran, produk, bahan baku, dan akun staf agar kasir dapat mulai berjualan.
category: setup-awal
order: 1
updated: '2026-11-25'
source: 'user-manual/source/01-pengenalan-velto-pos.md §1.5; FEATURE-INVENTORY.md §4'
screenshots: []
keywords:
  - setup
  - persiapan
  - onboarding
  - checklist
  - konfigurasi awal
related:
  - pengenalan-velto-pos
  - registrasi-bisnis-baru
  - identitas-toko-dan-outlet
  - staf-dan-peran
---

Urutan berikut mengikuti ketergantungan antar modul. Melewati salah satu langkah biasanya menyebabkan kasir tidak dapat bertransaksi atau laporan tidak lengkap.

## 1. Pastikan akun dan perusahaan aktif

Selesaikan [Registrasi Bisnis Baru](/docs/pos/registrasi-bisnis-baru/) bila perusahaan belum terdaftar, lalu masuk ke aplikasi. Untuk paket berbayar, pastikan tagihan aktivasi sudah lunas agar akun tidak tertahan pada halaman pembayaran. Status paket dan faktur dapat ditinjau melalui [Profil Perusahaan & Langganan](/docs/pos/profil-perusahaan-dan-langganan/).

**Hasil:** Anda dapat membuka menu **Settings**, **Products**, dan **Point of Sale**.

## 2. Atur identitas toko, outlet, pajak, dan pembayaran

1. Buka **Settings → Umum & Profil**, isi nama bisnis yang akan tampil di struk, aktifkan pelacakan HPP bila diperlukan, dan pilih zona waktu.
2. Buka **Settings → Manajemen Outlet**, pastikan minimal satu outlet berstatus aktif. Tambahkan cabang lain bila terminal POS beroperasi di lebih dari satu lokasi.
3. Buka **Settings → Pajak & Mata Uang**, tentukan apakah harga dikenai PPN dan apakah pajak bersifat eksklusif atau inklusif.
4. Buka **Settings → Pembayaran & Gateway**, isi rekening bank, QRIS manual, atau kredensial Tripay sesuai kanal yang akan diterima kasir.

**Hasil:** Struk menampilkan identitas toko yang benar dan modal pembayaran di POS menampilkan kanal yang tersedia.

Pelajari: [Identitas Toko & Outlet](/docs/pos/identitas-toko-dan-outlet/) dan [Pembayaran, Pajak & Laporan Otomatis](/docs/pos/pembayaran-pajak-dan-laporan-otomatis/).

## 3. Siapkan bahan baku (opsional, jika HPP aktif)

Bila produk dihitung modalnya dari resep, daftarkan bahan baku beserta satuan dasar, satuan beli, dan rasio konversinya. Catat pembelian awal agar stok bahan baku dan nilai modal rata-rata terisi.

**Hasil:** Bahan baku muncul di daftar bahan baku outlet dengan stok awal yang benar.

Pelajari: [Bahan Baku & Resep (HPP)](/docs/pos/bahan-baku-dan-resep/).

## 4. Buat kategori dan produk

1. Buat kategori agar katalog POS mudah disaring.
2. Tambahkan produk: nama, SKU, tipe katalog (**Direct** atau **Recipe**), kategori, satuan dasar, harga jual, dan harga modal bila HPP aktif.
3. Tautkan resep untuk produk bertipe **Recipe**, atau atur stok awal melalui **Stock Levels** untuk produk **Direct**.

**Hasil:** Produk tampil di terminal POS dengan harga dan ketersediaan stok yang sesuai.

Pelajari: [Katalog Produk](/docs/pos/katalog-produk/) dan [Stok & Transfer](/docs/pos/stok-dan-transfer/).

## 5. Daftarkan akun staf dan kasir

Buat akun untuk setiap operator, pilih peran yang tepat, dan petakan ke outlet tempat ia bertugas. Untuk kasir, periksa pengaturan shift: batas shift terbuka bersamaan dan izin *force close*.

**Hasil:** Setiap kasir dapat login dan hanya melihat data outletnya.

Pelajari: [Staf & Aturan Shift](/docs/pos/staf-dan-peran/).

## 6. Uji satu transaksi, lalu mulai operasional harian

Lakukan satu transaksi percobaan (misalnya pembayaran tunai senilai kecil), cetak struk, lalu refund atau void transaksi tersebut agar laporan tetap bersih. Setelah alur terbukti, mulai operasional normal:

**Buka shift → layani transaksi di POS → tutup shift dan hitung uang laci → persetujuan selisih kas bila diperlukan.**

Pelajari: [Terminal POS](/docs/pos/terminal-pos/), [Checkout & Pembayaran](/docs/pos/checkout-dan-pembayaran/), dan [Buka, Pantau & Tutup Shift](/docs/pos/buka-pantau-tutup-shift/).

## Daftar periksa singkat

- [ ] Akun aktif dan dashboard dapat dibuka
- [ ] Tagihan aktivasi sudah lunas (bila memilih paket berbayar)
- [ ] Minimal satu outlet aktif
- [ ] Nama toko dan zona waktu benar
- [ ] Pajak aktif/tidak aktif sesuai kebutuhan
- [ ] Minimal satu metode pembayaran siap dipakai
- [ ] Kategori dan produk sudah tampil di POS
- [ ] Bahan baku dan resep terisi (bila HPP aktif)
- [ ] Akun kasir terhubung ke outlet yang benar
- [ ] Transaksi percobaan berhasil dan struk tercetak

> **Catatan**
> Beberapa langkah hanya tersedia bila paket langganan mengaktifkan fitur terkait, misalnya HPP, transfer stok, atau manajemen shift. Jika menu tidak muncul, periksa paket yang aktif sebelum menganggapnya sebagai gangguan.
