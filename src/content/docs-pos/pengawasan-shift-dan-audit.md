---
title: Pengawasan Shift & Audit Trail
description: Memantau seluruh shift cabang, menyetujui selisih kas, menutup paksa shift, mengekspor laporan, dan meninjau jejak audit toko.
category: shift
order: 2
updated: '2026-11-25'
source: 'user-manual/source/10-manajemen-shift-dan-audit.md §10.4–10.5'
screenshots:
  - 41-admin-shifts.png
  - 42-admin-audit-trail.png
keywords:
  - admin shift
  - approval
  - force close
  - ekspor
  - audit trail
related:
  - buka-pantau-tutup-shift
  - laporan-performa-staf
  - referensi-hak-akses
---

Halaman **Shifts & Kasir** (`/admin/shifts`) dipakai pengawas untuk meninjau seluruh shift cabang, menyetujui selisih kas, menutup paksa shift yang tertinggal, dan mengekspor rekapan.

## Hak akses

Halaman ini membutuhkan fitur `has_shift_management` pada paket dan hanya dapat dibuka Super Admin, Manager, serta Supervisor.

## Memantau dan menindaklanjuti shift

1. Buka menu **Shifts & Kasir** (`/admin/shifts`).
2. Gunakan filter di bagian atas untuk menyaring berdasarkan **Outlet**, nama kasir, **Status** (`open`, `closed`, `pending_approval`, `force_closed`), serta tanggal atau rentang waktu.
3. Tindakan yang tersedia pada daftar shift:
   - **Lihat Detail** — rincian transaksi, log mutasi kas, foto buka shift, dan perbandingan *Expected vs Closing Cash*.
   - **Approve** — khusus **Super Admin** dan **Supervisor** untuk shift berstatus `pending_approval`, setelah melakukan pengecekan fisik dengan kasir.
   - **Force Close** — menutup paksa shift berstatus `open` bila opsi *Allow supervisor to force close shift* diaktifkan pada profil staf terkait.
   - **Ekspor Data** — mengunduh rekapan shift ke format **PDF**, **Excel (.xlsx)**, atau **CSV**.

<figure class="doc-figure">
  <img src="/images/docs/pos/41-admin-shifts.webp" alt="Halaman manajemen shift admin menampilkan shift terbuka, selesai, dan tertunda persetujuan beserta aksi approve dan force close" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 10.4 — Halaman Manajemen Shift Admin dengan shift terbuka, selesai, dan tertunda persetujuan.</figcaption>
</figure>

> **Penting**
> Tombol **Approve** hanya dieksekusi oleh Super Admin dan Supervisor. Manager dapat meninjau dan menutup paksa shift, tetapi tidak menyetujui selisih kas.

## Meninjau audit trail toko

1. Dari halaman **Shifts & Kasir**, klik **Audit Trail** di bagian atas (rute `/admin/audit-trail` tidak tampil di sidebar utama).
2. Gunakan filter **Event Action**, **Outlet**, dan **Date** untuk melacak perubahan pengaturan, pembukaan/penutupan shift, dan intervensi administratif lain secara kronologis.
3. Informasi sensitif seperti kata sandi dan kunci API disamarkan otomatis oleh sistem.

<figure class="doc-figure">
  <img src="/images/docs/pos/42-admin-audit-trail.webp" alt="Halaman system audit trail dengan filter event action, outlet, dan tanggal untuk meninjau aktivitas staf" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 10.5 — Halaman System Audit Trail untuk mengaudit aktivitas staf di seluruh cabang.</figcaption>
</figure>

## Kas masuk dan kas keluar laci

Pencatatan pergerakan uang tunai manual ke dalam atau keluar laci selama shift berjalan (`/cash-drawer/movement`) tersedia melalui halaman **Command Center** (`Dashboard → Applications & Tools → Command Center`), bukan dari halaman Shift atau POS.

## Kendala umum

- **Shift tidak bisa di-approve** — pastikan status shift `pending_approval` dan akun Anda Super Admin atau Supervisor.
- **Tombol Force Close tidak tersedia** — periksa opsi *Allow supervisor to force close shift* pada profil staf kasir terkait.
- **Data shift tidak muncul** — periksa paket `has_shift_management` dan filter outlet/tanggal.
