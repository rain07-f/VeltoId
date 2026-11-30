---
title: Akses & Login
description: Cara masuk ke Velto POS, memulihkan kata sandi, mengatur profil pribadi, dan menangani kendala login yang umum.
category: mulai
order: 3
updated: '2026-11-25'
source: 'user-manual/source/02-akses-sistem-dan-login.md §2.2, §2.4–2.6'
screenshots:
  - 01-login-page.png
  - 03-forgot-password.png
  - 06-personal-profile.png
keywords:
  - login
  - masuk
  - password
  - lupa password
  - profil
  - akun
related:
  - pengenalan-velto-pos
  - registrasi-bisnis-baru
  - navigasi-antarmuka
  - troubleshooting
---

Halaman **Masuk** (`/login`) memverifikasi identitas pengguna sebelum mengarahkan setiap peran ke ruang kerjanya. Seluruh pengguna toko yang berstatus aktif menggunakan halaman yang sama; menu yang tampil setelah login menyesuaikan peran masing-masing.

Jika perusahaan belum terdaftar, selesaikan terlebih dahulu [Registrasi Bisnis Baru](/docs/pos/registrasi-bisnis-baru/). Pemilik usaha yang tagihan aktivasinya belum lunas akan diarahkan ke halaman pembayaran sebelum dapat membuka dashboard.

## Prasyarat

- Alamat email dan kata sandi sudah didaftarkan oleh administrator toko, atau akun pemilik dibuat melalui pendaftaran perusahaan.
- Akun berstatus aktif (**Authorized**). Jika akun dicabut, minta Super Admin mengaktifkannya kembali melalui **Staff & Roles**.
- Perusahaan tidak sedang tertahan pada status aktivasi atau penangguhan langganan.

## Langkah login

1. Buka alamat aplikasi Velto POS di browser. Sistem menampilkan halaman **Masuk**.
2. Masukkan alamat email terdaftar pada kolom **Email**.
3. Ketik kata sandi pada kolom **Password**. Gunakan ikon mata di kanan kolom untuk menampilkan atau menyembunyikan karakter sandi.
4. *(Opsional)* Centang **Ingat perangkat ini** bila perangkat dipakai khusus di terminal toko agar sesi lebih tahan lama.
5. Jika administrator platform mengaktifkan perlindungan anti-bot **Cloudflare Turnstile**, selesaikan verifikasi keamanan yang muncul.
6. Klik **Masuk**.

<figure class="doc-figure">
  <img src="/images/docs/pos/01-login-page.webp" alt="Halaman login Velto POS dengan kolom email, kata sandi, tombol masuk, dan tautan pendaftaran bisnis" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 2.1 — Halaman login Velto POS beserta kolom input dan tautan pendukung.</figcaption>
</figure>

## Opsi tambahan pada halaman login

- **Masuk dengan Google Account**: tombol ini hanya muncul jika **Google OAuth SSO** diaktifkan administrator platform. Gunakan akun Google yang emailnya sudah terdaftar atau tertaut.
- **Lupa Password?**: membuka alur reset kata sandi.
- **Changelog**: tampil bila administrator platform memublikasikan catatan pembaruan sistem.
- **Daftarkan bisnis Anda**: tautan pendaftaran perusahaan baru, termasuk pemilihan paket dan add-on. Prosedurnya dijelaskan pada [Registrasi Bisnis Baru](/docs/pos/registrasi-bisnis-baru/).

> **Catatan**
> Jika verifikasi OTP diaktifkan pada konfigurasi server, setelah login Anda diarahkan ke halaman verifikasi untuk memasukkan kode 6 digit yang dikirim ke email. Ketersediaan OTP tidak dapat diubah dari antarmuka pengguna toko.

## Jika lupa kata sandi

1. Pada halaman login, klik **Lupa Password?**.
2. Masukkan alamat email akun terdaftar pada kolom **Email Terdaftar**.
3. Selesaikan verifikasi keamanan bila diminta, lalu klik **Kirim Tautan Reset**.
4. Buka email masuk, klik tautan reset, lalu isi **Password Baru** dan **Konfirmasi Password Baru**.
5. Klik **Simpan Password Baru**, kemudian masuk kembali menggunakan kata sandi baru.

<figure class="doc-figure">
  <img src="/images/docs/pos/03-forgot-password.webp" alt="Halaman permintaan tautan reset kata sandi Velto POS dengan kolom email terdaftar" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 2.3 — Halaman permintaan tautan reset kata sandi.</figcaption>
</figure>

> **Penting**
> Tautan reset hanya berlaku untuk satu kali penggunaan. Jika email tidak masuk, periksa folder spam dan pastikan alamat email diketik tanpa spasi tambahan.

## Mengatur profil pribadi

Setiap pengguna dapat mengubah data akunnya sendiri tanpa melibatkan administrator.

1. Klik foto atau nama pengguna di pojok kanan atas bilah atas, lalu pilih **Personal Profile**.
2. Pada kartu **Informasi Profil Pengguna**, ubah **Nama Lengkap**, **Email Login**, atau **Nomor Telepon**, lalu klik **Simpan Profil**.
3. Pada kartu **Ubah Kata Sandi**, isi **Kata Sandi Saat Ini**, **Kata Sandi Baru**, dan **Konfirmasi Kata Sandi Baru**, lalu klik **Perbarui Kata Sandi**.
4. Pada kartu **Single Sign-On (Google OAuth)**, klik **Putuskan Tautan** untuk melepas akses login melalui Google.

<figure class="doc-figure">
  <img src="/images/docs/pos/06-personal-profile.webp" alt="Halaman pengaturan profil pribadi dengan kartu informasi profil, ubah kata sandi, dan tautan Google SSO" width="1440" height="1070" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 2.4 — Pengaturan profil dan kata sandi pengguna pribadi.</figcaption>
</figure>

## Kendala umum

- **“The provided credentials do not match our records”** — pastikan tidak ada spasi berlebih pada email dan tombol *Caps Lock* tidak aktif. Gunakan **Lupa Password?** bila perlu mengatur ulang sandi.
- **“Too many login attempts”** — pada lingkungan produksi, percobaan login dibatasi **5 kali per menit**. Tunggu sesuai hitungan detik yang tertera, lalu coba lagi.
- **Akun tidak aktif** — hubungi Super Admin atau Owner toko untuk mengaktifkan kembali akun melalui **Staff & Roles**.
