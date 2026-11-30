---
title: Buka, Pantau & Tutup Shift
description: Alur shift kasir dari modal awal, pemantauan penjualan berjalan, penghitungan pecahan uang, hingga status selisih kas.
category: shift
order: 1
updated: '2026-11-25'
source: 'user-manual/source/10-manajemen-shift-dan-audit.md §10.1–10.3'
screenshots:
  - 38-shift-open.png
  - 39-shift-current.png
  - 40-shift-close.png
keywords:
  - shift
  - kasir
  - modal awal
  - tutup shift
  - selisih kas
  - pecahan uang
related:
  - pengawasan-shift-dan-audit
  - terminal-pos
  - refund-dan-void
---

Sistem shift menjaga akuntabilitas uang kas di laci sejak toko dibuka hingga tutup. Setiap transaksi tunai, refund tunai, dan kas masuk/keluar tercatat pada shift aktif, lalu direkonsiliasi dengan penghitungan pecahan uang fisik saat tutup shift.

## Hak akses

- **Kasir** — membuka shift sendiri (`/shift/open`), melihat status shift aktif (`/shift/current`), dan menutup shift sendiri (`/shift/close`).
- **Supervisor & Super Admin** — mengawasi seluruh shift cabang (`/admin/shifts`), meninjau detail, mengekspor laporan, menyetujui shift berselisih kas, dan melakukan *force close*.
- **Manager** — melihat daftar dan detail shift, mengekspor laporan, serta melakukan *force close* bila diizinkan. Persetujuan selisih hanya dieksekusi oleh Super Admin dan Supervisor.

## Membuka shift

1. Login sebagai kasir. Pada dashboard, klik **Open Shift Now** (atau buka `/shift/open`).
2. Pastikan **Outlet** yang dipilih sesuai cabang kerja dan nama kasir benar.
3. Masukkan **Opening Cash** — modal awal uang kembalian di laci, misalnya `Rp 300.000`.
4. **Verifikasi identitas (kondisional)**: bila paket memiliki fitur `has_face_capture`, nyalakan kamera dan ambil foto selfie sebelum tombol buka shift aktif.
5. Klik **Open Shift & Start Selling** untuk mengaktifkan shift dan membuka akses ke POS.

<figure class="doc-figure">
  <img src="/images/docs/pos/38-shift-open.webp" alt="Formulir pembukaan shift kasir dengan pilihan outlet, nama kasir, dan input modal awal laci" width="1440" height="910" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 10.1 — Formulir Pembukaan Shift Kasir untuk mencatat outlet dan modal awal laci.</figcaption>
</figure>

> **Tips**
> Hitung modal awal sebelum mengisi formulir. Nominal ini menjadi dasar perhitungan *Expected Cash* saat tutup shift.

## Memantau shift berjalan

Buka menu **Shift & Kasir** (`/shift/current`) untuk melihat ringkasan **Opening Cash**, **Total Sales**, **Total Refunds**, dan **Expected Cash** di laci saat ini, beserta daftar transaksi selama shift berlangsung.

<figure class="doc-figure">
  <img src="/images/docs/pos/39-shift-current.webp" alt="Halaman detail shift aktif dengan ringkasan penjualan tunai dan nontunai serta daftar transaksi shift" width="1440" height="960" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 10.2 — Rincian shift kasir yang sedang aktif beserta ringkasan penjualan tunai/nontunai.</figcaption>
</figure>

## Menutup shift dan menghitung pecahan uang

1. Dari dashboard atau menu shift, klik **Close Shift** (`/shift/close`).
2. Periksa **Opening Cash** dan **Expected Cash Total** — jumlah uang tunai yang seharusnya ada di laci menurut sistem.
3. Pada tabel **Physical Denomination Count**, hitung fisik lembar uang dan koin di laci, lalu ketik jumlah lembar/keping untuk setiap pecahan: `Rp 100.000`, `Rp 50.000`, `Rp 20.000`, `Rp 10.000`, `Rp 5.000`, `Rp 2.000`, `Rp 1.000`, hingga koin `Rp 100`.
4. Sistem menjumlahkan total uang fisik (*Closing Cash*) dan menampilkan **Selisih (Variance)**:
   - Selisih `0` atau di bawah toleransi (`< Rp 100.000` dan `< 0,5%` dari *Expected Cash*) — shift langsung berstatus **Closed**.
   - Selisih melebihi toleransi (`>= Rp 100.000` atau `>= 0,5%`) — shift masuk status **Pending Approval** untuk ditinjau Supervisor atau Super Admin.
5. Klik tombol finalisasi.

<figure class="doc-figure">
  <img src="/images/docs/pos/40-shift-close.webp" alt="Formulir tutup shift dengan expected cash, tabel penghitung pecahan uang, dan tombol finalisasi" width="1440" height="1210" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 10.3 — Formulir Tutup Shift dengan Expected Cash, tabel hitung pecahan uang, dan tombol finalisasi.</figcaption>
</figure>

> **Peringatan**
> Jika total hitungan fisik bernilai Rp 0, tombol kirim pada layar tutup shift dinonaktifkan otomatis. Masukkan minimal satu pecahan sesuai kondisi laci. Bila laci benar-benar kosong, minta Supervisor atau Admin melakukan **Force Close** melalui `/admin/shifts`.

> **Catatan**
> Bila fitur `has_face_capture` aktif, formulir tutup shift meminta input teks verifikasi penutupan, bukan jepretan kamera seperti pada formulir buka shift.

## Status shift

| Status | Arti |
| :--- | :--- |
| `open` | Shift berjalan; transaksi kasir tercatat ke shift ini. |
| `closed` | Shift selesai dan selisih kas berada dalam toleransi. |
| `pending_approval` | Shift selesai dengan selisih melebihi toleransi dan menunggu persetujuan. |
| `force_closed` | Shift ditutup paksa oleh pengawas karena kasir tidak menutupnya. |

## Kendala umum

- **Tombol konfirmasi tutup shift tidak aktif** — total hitungan fisik masih Rp 0. Masukkan minimal satu pecahan.
- **Shift berstatus `Pending Approval`** — selisih melebihi toleransi; minta Supervisor atau Super Admin menyetujui melalui `/admin/shifts`.
- **Kasir tidak bisa masuk POS** — shift belum dibuka pada outlet yang benar.
