---
title: Layanan Bantuan (Tiket)
description: Membuka tiket bantuan ke tim dukungan Velto, memantau status penanganan, dan membalas diskusi tiket dari dashboard toko.
category: bantuan
order: 2
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Bab 14 (halaman 70–72)'
screenshots:
  - 50-admin-tickets.png
  - 51-admin-tickets-detail.png
keywords:
  - bantuan
  - support
  - tiket
  - helpdesk
  - kendala teknis
  - lampiran
related:
  - troubleshooting
  - pengawasan-shift-dan-audit
---

Jika toko mengalami kendala teknis—misalnya pengaturan printer, pertanyaan tentang fitur paket, atau gangguan sinkronisasi pembayaran—pengelola dapat menghubungi tim dukungan pusat Velto POS melalui sistem tiket terintegrasi di `/admin/tickets` tanpa berpindah platform.

## Hak akses dan lokasi menu

- **Hak akses**: **Super Admin**, **Manager**, dan **Supervisor**. Kasir tidak memiliki akses untuk membuka atau melihat tiket dukungan.
- **Cara mengakses**: *Dashboard → Applications & Tools → System & Support → Support* (`/admin/tickets`). Tautan ini tidak berada pada menu sidebar kiri.

## Membuka tiket bantuan baru

1. Buka halaman **Support Tickets** (`/admin/tickets`).
2. Klik **Buat Tiket Baru** (`/admin/tickets/create`).
3. Isi rincian tiket:
   - **Subjek Tiket** — ringkasan singkat kendala, misalnya “Panduan konfigurasi printer thermal POS58 pada Windows”.
   - **Kategori** — pilih kategori masalah yang paling relevan.
   - **Prioritas** — pilih tingkat urgensi: **Rendah**, **Normal**, **Tinggi**, atau **Urgent**.
   - **Pesan / Deskripsi** — jelaskan kronologi masalah, pesan error yang muncul, atau nama menu yang terdampak.
   - **Lampiran (Opsional)** — unggah screenshot error atau file pendukung untuk mempercepat penelusuran tim support.
4. Klik kirim tiket. Tiket baru masuk antrean tim Support dengan status awal **Terbuka** (`open`).

<figure class="doc-figure">
  <img src="/images/docs/pos/50-admin-tickets.webp" alt="Halaman Support Tickets menampilkan riwayat tiket bantuan toko beserta subjek, prioritas, status, dan aksi melihat diskusi" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 14.1 — Halaman Support Tickets menampilkan riwayat pengaduan toko beserta status penanganannya.</figcaption>
</figure>

## Memantau dan membalas diskusi tiket

1. Dari tabel tiket, klik judul tiket atau tombol **Lihat Diskusi**.
2. Periksa badge status di bagian atas tiket:
   - **Terbuka** (`open`) — menunggu antrean petugas support.
   - **Diproses** (`in_progress`) — sedang ditangani dan sudah mendapat tanggapan tim support.
   - **Selesai** (`resolved`) — kendala telah diselesaikan.
   - **Ditutup** (`closed`) — tiket telah diarsipkan atau selesai.
3. Ketik balasan lanjutan pada kotak komentar di bawah alur percakapan, tambahkan lampiran bila diperlukan, lalu klik **Kirim Balasan**.

<figure class="doc-figure">
  <img src="/images/docs/pos/51-admin-tickets-detail.webp" alt="Halaman detail tiket dengan riwayat percakapan antara pengelola toko dan tim support platform serta kolom balasan" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 14.2 — Riwayat percakapan antara pengelola toko dan tim Support Platform pada detail tiket.</figcaption>
</figure>

> **Tips**
> Sertakan nama outlet, waktu kejadian, nomor faktur, dan tangkapan layar pesan kesalahan. Informasi ini mempercepat tim support menemukan penyebab masalah.

## Hasil yang diharapkan

Ketika tim Support Platform membalas tiket melalui panel pusat, status tiket otomatis diperbarui menjadi **Diproses** dan notifikasi balasan dikirimkan ke email pembuat tiket bila SMTP platform aktif.

## Kendala umum

- **Menu Support tidak muncul** — pastikan akun menggunakan peran Super Admin, Manager, atau Supervisor. Kasir tidak memiliki akses ke tiket.
- **Balasan tidak masuk ke email** — notifikasi bergantung pada konfigurasi SMTP platform. Status tiket tetap dapat dipantau langsung pada halaman detail tiket.
- **Tiket tidak ditemukan** — gunakan tautan dari *Applications & Tools* di dashboard, karena halaman tiket tidak tercantum pada sidebar.
