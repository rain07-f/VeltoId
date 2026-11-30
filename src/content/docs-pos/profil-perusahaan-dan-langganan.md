---
title: Profil Perusahaan & Langganan
description: Memperbarui profil legal perusahaan, meninjau masa aktif paket, melakukan upgrade, dan memantau faktur langganan dari akun Company Owner.
category: pengaturan
order: 3
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Bab 4 §4.4–4.5 (halaman 23–25)'
screenshots:
  - 12-account-subscription.png
  - 13-account-billing.png
  - 14-account-company.png
keywords:
  - company owner
  - profil perusahaan
  - logo
  - langganan
  - upgrade paket
  - faktur
  - billing
  - tripay
related:
  - identitas-toko-dan-outlet
  - registrasi-bisnis-baru
  - troubleshooting
---

Halaman khusus pemilik akun mengelola identitas legal perusahaan, masa aktif paket langganan, dan riwayat tagihan. Ketiganya dapat dibuka dari menu **Settings** maupun melalui rute langsung `/admin/account/*`.

## Hak akses dan prasyarat

- Seluruh tindakan pada halaman ini dibatasi oleh pengaman **Company Owner** (`is_owner = true`).
- Tab **Profil Perusahaan** dan **Langganan & Paket** tetap terlihat di `/admin/settings`, tetapi Super Admin non-pemilik akan menerima kode akses terlarang (**403**) saat mengubah profil legal, melakukan upgrade, atau membuka riwayat billing.
- Gunakan akun pemilik yang didaftarkan pertama kali saat perusahaan dibuat (lihat [Registrasi Bisnis Baru](/docs/pos/registrasi-bisnis-baru/)).

## Profil legal perusahaan

1. Buka **Profil Legal Perusahaan** (`/admin/account/company`).
2. Unggah atau hapus **logo perusahaan**. Logo tampil di header struk kasir dan portal admin, mendukung format **JPG, PNG, WebP, atau SVG** dengan ukuran maksimal **2 MB**. Unggah logo memerlukan fitur `has_branding` pada paket.
3. Perbarui **nama legal perusahaan**, **email resmi**, **nomor telepon**, dan **deskripsi usaha**.
4. Simpan perubahan.

<figure class="doc-figure">
  <img src="/images/docs/pos/14-account-company.webp" alt="Halaman profil legal perusahaan untuk mengunggah logo serta memperbarui nama legal, email resmi, telepon, dan deskripsi usaha" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.8 — Halaman Profil Legal &amp; Logo Perusahaan.</figcaption>
</figure>

> **Catatan**
> Profil legal berbeda dari **Nama Bisnis / Toko di POS** pada tab **Umum & Profil**. Nama toko mengatur teks yang tampil di struk dan dashboard kasir, sedangkan profil legal menyimpan identitas resmi perusahaan. Lihat [Identitas Toko & Outlet](/docs/pos/identitas-toko-dan-outlet/).

## Langganan dan upgrade paket

1. Buka **Langganan & Upgrade Paket** (`/admin/account/subscription`).
2. Tinjau masa berlaku paket yang sedang aktif beserta daftar paket yang tersedia.
3. Pilih paket baru, lalu klik **Upgrade ke Paket Ini**.
4. Periksa kuota yang melekat pada paket, misalnya `max_outlets` untuk jumlah cabang dan `max_users` untuk jumlah staf aktif.

<figure class="doc-figure">
  <img src="/images/docs/pos/12-account-subscription.webp" alt="Halaman status paket langganan dengan masa berlaku aktif dan pilihan paket untuk upgrade" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.6 — Halaman status paket langganan dan pilihan upgrade.</figcaption>
</figure>

## Riwayat faktur dan billing

1. Buka **Riwayat Faktur & Billing** (`/admin/account/billing`).
2. Pantau status setiap invoice langganan: **Lunas**, **Menunggu Pembayaran**, **Gagal**, atau **Kedaluwarsa**.
3. Pada invoice berstatus **Menunggu Pembayaran**, klik **Bayar Sekarang** untuk menyelesaikan pembayaran melalui Tripay.
4. Pada invoice yang sudah lunas, klik **Lihat Bukti** untuk membuka bukti pembayaran.

<figure class="doc-figure">
  <img src="/images/docs/pos/13-account-billing.webp" alt="Daftar faktur pembayaran langganan dengan status lunas, menunggu pembayaran, gagal, atau kedaluwarsa beserta aksi bayar dan lihat bukti" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 4.7 — Daftar faktur pembayaran langganan perusahaan.</figcaption>
</figure>

> **Peringatan**
> Upgrade paket dan pembayaran tagihan berdampak langsung pada masa aktif layanan serta kuota outlet dan pengguna. Pastikan paket yang dipilih sudah sesuai sebelum menyelesaikan pembayaran.

## Kendala umum

- **Muncul 403 saat menyimpan profil perusahaan atau upgrade paket** — pastikan Anda login sebagai **Company Owner**, bukan Super Admin biasa.
- **Gagal menambah outlet baru** — periksa kuota `max_outlets` pada paket aktif di `/admin/account/subscription`. Upgrade paket diperlukan bila kuota sudah penuh.
- **Invoice masih berstatus Menunggu Pembayaran** — selesaikan melalui **Bayar Sekarang** sebelum masa berlaku tagihan berakhir.
- **Akun tertahan di halaman pending atau suspended** — ikuti tombol pembayaran pada halaman `/billing/pending`, atau gunakan kontak bantuan platform pada halaman `/billing/suspended`.
