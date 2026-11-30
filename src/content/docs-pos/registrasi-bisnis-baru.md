---
title: Registrasi Bisnis Baru
description: Mendaftarkan perusahaan dan akun pemilik di Velto POS, memilih paket serta add-on, memakai kode promo, dan mengikuti alur aktivasi akun.
category: mulai
order: 2
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Bab 2 §2.3 (halaman 9–11)'
screenshots:
  - 02-register-company.png
keywords:
  - registrasi
  - daftar
  - register company
  - onboarding
  - paket langganan
  - kode promo
  - aktivasi akun
related:
  - akses-dan-login
  - profil-perusahaan-dan-langganan
  - checklist-setup-awal
---

Halaman **Mulai Bersama Velto POS** (`/register-company`) mendaftarkan perusahaan baru sekaligus membuat akun pemilik (*Company Owner* yang juga berperan sebagai Super Admin). Pendaftaran dapat dilakukan langsung oleh pemilik usaha atau oleh pengguna baru yang masuk melalui Google SSO dan belum memiliki perusahaan.

## Hak akses dan prasyarat

- **Tamu publik** yang membuka `/register-company`, atau **pengguna baru Google SSO** yang belum terhubung ke perusahaan mana pun.
- Data bisnis sudah disiapkan, termasuk **nama usaha** dan **kategori/jenis bisnis** yang menentukan fitur POS (lihat [Pengenalan Velto POS](/docs/pos/pengenalan-velto-pos/)).
- Alamat **email pemilik** yang aktif. Email ini menjadi akun login pertama dan pemegang kewenangan *Company Owner*.

## Langkah pendaftaran

1. Dari halaman login, klik **Daftarkan bisnis Anda** untuk membuka halaman **Mulai Bersama Velto POS** (`/register-company`).
2. Pada bagian **1. Informasi Bisnis**, isi:
   - **Nama Usaha / Perusahaan** (wajib).
   - **Email Usaha** (opsional).
   - **Kategori / Jenis Bisnis** — pilih jenis usaha yang sesuai, misalnya F&B, Retail, Barbershop & Salon, Laundry, Car Wash, Bengkel, atau Electronic Service.
3. Pada bagian **2. Akun Pemilik (Super Admin)**, masukkan **Nama Lengkap**, **Email Pemilik (Untuk Login)**, dan **Password** minimal 8 karakter dengan kombinasi huruf, angka, dan simbol. Indikator kekuatan sandi akan tercentang otomatis saat syarat terpenuhi. Lengkapi juga **Konfirmasi Password**.
4. Pada bagian **3. Pilih Paket Berlangganan**, klik kartu paket utama (*bundle*) yang diinginkan dan centang **Modul Tambahan (Add-ons)** bila tersedia.
5. Pada bagian **4. Kode Promo & Ringkasan**:
   - *(Opsional)* Masukkan kode promo atau voucher pada kolom **Kode Promo / Voucher (Opsional)** bila memiliki potongan dari platform. Nilai potongan dihitung di server saat formulir dikirim.
   - Periksa kembali total pada kotak **Ringkasan Pendaftaran**.
   - Selesaikan widget **Cloudflare Turnstile** bila ditampilkan.
6. Klik **Daftarkan Bisnis Sekarang**.

<figure class="doc-figure">
  <img src="/images/docs/pos/02-register-company.webp" alt="Halaman registrasi perusahaan baru dengan formulir informasi bisnis, akun pemilik, pilihan paket langganan, kode promo, dan ringkasan pendaftaran" width="1440" height="1494" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 2.2 — Halaman registrasi perusahaan baru dengan pemilihan vertikal usaha dan paket langganan.</figcaption>
</figure>

> **Catatan**
> Ketersediaan paket, modul tambahan, dan kanal pembayaran mengikuti konfigurasi platform. Periksa ringkasan sebelum mengirim formulir karena total tagihan dihitung di server.

## Alur aktivasi setelah mendaftar

Perlakuan akun bergantung pada total tagihan paket yang dipilih:

- **Paket gratis atau total tagihan Rp 0** — perusahaan dan akun Owner langsung berstatus aktif, lalu diarahkan ke `/dashboard`.
- **Paket berbayar** — sistem menerbitkan nomor tagihan (`SAAS-INV-...`) yang berlaku **24 jam** dan mengarahkan ke halaman **Pembayaran Berlangganan** (`/billing/{invoice}/pay`). Pilih metode pembayaran **QRIS**, **Virtual Account**, atau **e-Wallet** melalui Tripay. Halaman status memeriksa pembayaran secara otomatis setiap **3 detik**; setelah lunas, perusahaan aktif secara otomatis.

> **Penting**
> Nomor tagihan aktivasi hanya berlaku 24 jam. Selesaikan pembayaran dari halaman yang disediakan agar perusahaan tidak tertahan pada status menunggu aktivasi.

## Status akun pending atau suspended

- **Akun Dalam Proses Aktivasi** (`/billing/pending`) — muncul bila pemilik login sebelum tagihan aktivasi dibayar. Halaman menyediakan tombol **Selesaikan Pembayaran Sekarang** untuk melanjutkan pembayaran.
- **Akses Akun Ditangguhkan** (`/billing/suspended`) — muncul bila masa langganan dibekukan atau kedaluwarsa. Halaman menyediakan tombol kontak **WhatsApp/Email** bantuan platform.

## Hasil yang diharapkan

- Perusahaan baru tercatat dan akun pemilik dapat digunakan untuk login.
- Untuk paket gratis, dashboard langsung dapat dibuka. Untuk paket berbayar, dashboard terbuka setelah tagihan aktivasi lunas.
- Paket aktif, masa berlaku, dan faktur dapat ditinjau kembali melalui [Profil Perusahaan & Langganan](/docs/pos/profil-perusahaan-dan-langganan/).
