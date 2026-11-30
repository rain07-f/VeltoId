---
title: Identitas Toko & Outlet
description: Mengatur nama toko yang tampil di struk, pelacakan HPP, zona waktu, serta menambah dan menonaktifkan outlet.
category: pengaturan
order: 1
updated: '2026-11-25'
source: 'user-manual/source/04-pengaturan-perusahaan-dan-outlet.md §4.1–4.3 (tab Umum & Profil dan Manajemen Outlet)'
screenshots:
  - 07-settings-general.png
  - 08-settings-outlets.png
keywords:
  - settings
  - identitas toko
  - outlet
  - zona waktu
  - hpp
related:
  - pembayaran-pajak-dan-laporan-otomatis
  - profil-perusahaan-dan-langganan
  - checklist-setup-awal
  - stok-dan-transfer
---

Menu **Settings** (`/admin/settings`) adalah pusat kendali perusahaan: identitas toko pada struk, pelacakan HPP, cabang, metode pembayaran, pajak, dan laporan otomatis. Halaman ini hanya dapat dibuka **Super Admin**.

> **Catatan**
> Tab **Profil Perusahaan** dan **Langganan & Paket** memuat identitas legal serta penagihan langganan yang hanya dapat diubah pemilik akun. Prosedurnya dijelaskan pada [Profil Perusahaan & Langganan](/docs/pos/profil-perusahaan-dan-langganan/). Tindakan oleh Super Admin non-pemilik akan ditolak dengan kode **403**.

## Umum & Profil

1. Buka menu **Settings** dari sidebar kiri.
2. Pada tab **Umum & Profil**, lengkapi:
   - **Nama Bisnis / Toko di POS** — nama merek yang tampil pada bagian atas struk thermal dan PDF.
   - **Tampilkan nama toko di struk dan dashboard kasir** — centang untuk memakai nama kustom tersebut.
   - **Aktifkan pelacakan HPP (Harga Pokok Penjualan) & Bahan Baku** — centang bila toko memakai resep bahan baku untuk menghitung modal penjualan (membutuhkan paket `has_hpp`).
   - **Zona Waktu** — pilih **Asia/Jakarta** (WIB), **Asia/Makassar** (WITA), atau **Asia/Jayapura** (WIT) agar stempel waktu struk dan laporan akurat.
3. Simpan perubahan.

<figure class="doc-figure">
  <img src="/images/docs/pos/07-settings-general.webp" alt="Halaman pengaturan umum dan profil toko untuk nama bisnis, toggle pelacakan HPP, dan zona waktu" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.1 — Pengaturan Umum &amp; Profil untuk nama toko, HPP, dan zona waktu.</figcaption>
</figure>

> **Penting**
> Zona waktu memengaruhi pengelompokan transaksi harian pada dashboard dan laporan. Ubah hanya bila toko memang beroperasi pada zona waktu tersebut.

## Manajemen Outlet

1. Klik tab **Manajemen Outlet**.
2. Untuk menambah cabang, klik **Tambah Outlet**, masukkan **Nama Outlet**, **Alamat**, dan **Nomor Telepon**, lalu simpan.
3. Untuk mengubah detail cabang, klik tombol edit pada kartu atau baris outlet terkait.
4. Untuk menonaktifkan cabang tanpa menghapus riwayat penjualannya, gunakan tombol status aktif/nonaktif (**Toggle Active**).

<figure class="doc-figure">
  <img src="/images/docs/pos/08-settings-outlets.webp" alt="Tab Manajemen Outlet menampilkan daftar cabang, detail alamat, telepon, dan status aktif" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.2 — Daftar cabang dan pengaturan outlet aktif pada tab Manajemen Outlet.</figcaption>
</figure>

> **Catatan**
> Jumlah outlet dibatasi kuota `max_outlets` pada paket langganan. Outlet nonaktif tidak dapat dipilih kasir saat membuka shift.

## Kendala umum

- **Gagal menambah outlet baru** — periksa batas `max_outlets` pada paket langganan.
- **Nama toko tidak berubah di struk** — pastikan kolom **Nama Bisnis / Toko di POS** terisi dan opsi tampilkan nama toko dicentang.
- **Stempel waktu laporan tidak sesuai** — periksa zona waktu toko.
- **Menu Materials tidak tampil** — pastikan pelacakan HPP diaktifkan pada tab **Umum & Profil** dan paket memiliki `has_hpp`.
