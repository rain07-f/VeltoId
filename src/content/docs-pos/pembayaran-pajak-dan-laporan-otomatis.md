---
title: Pembayaran, Pajak & Laporan Otomatis
description: Mengatur rekening bank, QRIS manual, gateway Tripay, PPN eksklusif/inklusif, mata uang, dan pengiriman laporan terjadwal.
category: pengaturan
order: 2
updated: '2026-11-25'
source: 'user-manual/source/04-pengaturan-perusahaan-dan-outlet.md §4.3 (tab Pembayaran, Pajak, Laporan), §4.5'
screenshots:
  - 09-settings-payments.webp
  - 10-settings-tax-currency.webp
  - 11-settings-reports.webp
keywords:
  - pembayaran
  - qris
  - tripay
  - pajak
  - ppn
  - mata uang
  - laporan otomatis
related:
  - checkout-dan-pembayaran
  - identitas-toko-dan-outlet
  - laporan-keuangan
---

Tab pada menu **Settings** berikut menentukan kanal pembayaran yang tersedia di checkout, cara pajak dihitung, dan pengiriman laporan berkala.

## Pembayaran & Gateway

### Rekening bank

1. Klik **Tambah Rekening**.
2. Isi **Nama Bank** (mis. BCA, Mandiri, BRI), **Nomor Rekening**, **Nama Pemilik Rekening**, serta **Outlet** terkait atau semua outlet.
3. Simpan. Rekening dapat diaktifkan/nonaktifkan atau dihapus dari tabel.

> **Catatan**
> Tabel rekening saat ini menyediakan aksi **Tambah**, **Toggle Aktif**, dan **Hapus**. Untuk mengubah data rekening, hapus lalu tambahkan entri baru.

### QRIS statis manual

1. Aktifkan toggle **QRIS Manual**.
2. Unggah gambar QRIS resmi toko melalui komponen **QrisDecoderUploader**, atau tempel payload string EMV QRIS.
3. Simpan. Sistem menghitung nominal transaksi secara dinamis ke dalam payload QRIS saat checkout.

### Tripay payment gateway

1. Aktifkan toggle **Tripay Payment Gateway**.
2. Pilih mode **Sandbox** untuk uji coba atau **Production** untuk transaksi nyata.
3. Masukkan **Merchant Code**, **API Key**, dan **Private Key** dari dashboard Tripay, lalu simpan.

<figure class="doc-figure">
  <img src="/images/docs/pos/09-settings-payments.webp" alt="Pengaturan rekening bank, QRIS manual, dan integrasi Tripay dengan pilihan mode sandbox atau production" width="1440" height="1514" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.3 — Pengaturan Rekening Bank, QRIS Manual, dan integrasi Tripay.</figcaption>
</figure>

> **Peringatan**
> Kredensial Tripay bersifat rahasia. Jangan membagikan API Key atau Private Key melalui tangkapan layar, pesan, atau dokumen publik.

## Pajak & Mata Uang

1. Klik tab **Pajak & Mata Uang**.
2. Aktifkan **Aktifkan Pajak (PPN/PB1)** bila harga dikenai pajak.
3. Masukkan **Persentase Pajak (%)**, misalnya `10` atau `11`.
4. Pilih **Tipe Pajak**:
   - **Eksklusif** — pajak ditambahkan di atas total harga produk (*Subtotal + Pajak = Total Akhir*).
   - **Inklusif** — harga jual sudah termasuk pajak (*Total Akhir = Subtotal*).
5. Periksa **Simbol Mata Uang** (default `Rp`) dan **Kode ISO** (`IDR`), lalu simpan.

<figure class="doc-figure">
  <img src="/images/docs/pos/10-settings-tax-currency.webp" alt="Pengaturan pajak PPN eksklusif atau inklusif beserta simbol mata uang dan kode ISO" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.4 — Pengaturan PPN eksklusif/inklusif serta simbol mata uang.</figcaption>
</figure>

> **Tips**
> Tipe pajak mengubah total yang dibayar pelanggan. Pastikan jenis pajak sesuai dengan kebijakan harga toko sebelum transaksi harian berjalan.

## Laporan Otomatis

1. Klik tab **Laporan Otomatis**.
2. Centang **Aktifkan pengiriman laporan terjadwal**.
3. Pilih frekuensi: **Harian**, **Mingguan**, dan/atau **Bulanan**.
4. Masukkan alamat email penerima pada kolom **Email Penerima** (pisahkan dengan koma untuk beberapa alamat), lalu simpan.

<figure class="doc-figure">
  <img src="/images/docs/pos/11-settings-reports.webp" alt="Pengaturan pengiriman laporan otomatis dengan pilihan harian, mingguan, bulanan, dan alamat email penerima" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.5 — Konfigurasi pengiriman rekap laporan keuangan terjadwal melalui email.</figcaption>
</figure>

> **Catatan**
> Pengiriman laporan bergantung pada konfigurasi email server platform. Jika email tidak diterima, periksa folder spam sebelum menghubungi tim Velto.

## Kendala umum

- **Tombol QRIS Manual atau Gateway tidak tampil di POS** — pastikan toggle diaktifkan dan payload QRIS atau kredensial Tripay terisi lengkap sebelum menyimpan.
- **Pembayaran gateway tetap `pending`** — periksa mode (Sandbox/Production) dan kredensial Tripay; sinkronkan status dari detail transaksi.
- **Total tagihan tidak sesuai perhitungan manual** — periksa tipe pajak (eksklusif/inklusif) dan persentasenya.
- **Laporan terjadwal tidak terkirim** — pastikan toggle aktif, frekuensi dipilih, dan alamat email valid.
