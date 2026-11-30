---
title: Staf & Aturan Shift
description: Membuat akun operator, memetakan outlet tugas, mengatur aturan shift, serta mencabut atau menautkan ulang akses staf.
category: pengguna
order: 1
updated: '2026-11-25'
source: 'user-manual/source/05-manajemen-staf-dan-peran.md'
screenshots:
  - 15-users-list.png
  - 16-users-config-modal.png
keywords:
  - staf
  - operator
  - role
  - outlet
  - aturan shift
  - akun
related:
  - referensi-hak-akses
  - buka-pantau-tutup-shift
---

Menu **Staff & Roles** (`/admin/users`) memungkinkan administrator membuat akun operator untuk seluruh anggota tim, memetakan lokasi cabang tugas, dan mengatur kebijakan keamanan shift per pengguna.

## Hak akses dan prasyarat

- Khusus **Super Admin** dan **Company Owner**. Peran Manager, Supervisor, dan Kasir tidak dapat membuka halaman ini.
- Minimal sudah ada satu outlet aktif. Jumlah staf aktif tidak boleh melebihi batas `max_users` pada paket langganan.

## Menambahkan operator baru

1. Buka menu **Staff & Roles** (`/admin/users`).
2. Klik **Add New Operator**.
3. Lengkapi modal formulir:
   - **Name** — nama lengkap staf, tampil di struk nota dan laporan performa.
   - **Email** — alamat email unik untuk login.
   - **Password** dan **Confirm Password** — kata sandi awal akun.
   - **Role** — `super_admin`, `manager`, `supervisor`, atau `cashier`.
   - **Outlet Assignment** — cabang tempat staf bertugas. Super Admin dapat dikosongkan agar fleksibel mengakses seluruh cabang; kasir sebaiknya dipetakan ke outlet spesifik.
   - **Status** — pastikan aktif (**Authorized**).
4. Simpan untuk membuat akun.

<figure class="doc-figure">
  <img src="/images/docs/pos/15-users-list.webp" alt="Halaman Staff and Access Control dengan kolom pencarian, filter peran dan outlet, serta tombol aksi per operator" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 5.1 — Halaman Staff &amp; Access Control dengan filter peran/outlet dan aksi per operator.</figcaption>
</figure>

## Mengubah data dan aturan shift

1. Pada baris pengguna yang diinginkan, klik **Config**.
2. Perbarui nama, email, peran, cabang, status keaktifan (`Authorized` / `Revoked`), atau isi kata sandi baru. Kosongkan kolom kata sandi jika tidak ingin mengubahnya.
3. Pada bagian **Shift Settings**, sesuaikan:
   - **Max Concurrent Open Shifts** — batas shift yang boleh dibuka bersamaan oleh akun tersebut (default `1`).
   - **Mandatory active shift before taking orders** — kebijakan keharusan membuka shift sebelum transaksi. Pengontrol `/pos` dan `OrderController` secara otomatis mewajibkan shift aktif bagi kasir non-admin/supervisor.
   - **Allow supervisor to force close shift** — mengizinkan Supervisor atau Admin menutup paksa shift pengguna ini bila kasir lupa menutupnya.
4. Simpan perubahan.

<figure class="doc-figure">
  <img src="/images/docs/pos/16-users-config-modal.webp" alt="Modal konfigurasi operator untuk mengatur peran, cabang tugas, status, dan aturan shift kasir" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 5.2 — Modal konfigurasi operator untuk peran, cabang tugas, dan aturan shift kasir.</figcaption>
</figure>

## Mencari, memfilter, dan mencabut akses

- Gunakan **Filters** untuk menyaring **Search Name/Email**, **Role**, **Outlet Mapping**, atau **Status** (*Authorized* / *Revoked*).
- Jika staf menautkan login Google SSO, gunakan ikon gembok **Unlink Google SSO** untuk memutus akses Google staf tersebut.
- Klik ikon tempat sampah (**Revoke / Delete Operator**) untuk menghapus atau mencabut akses staf secara permanen setelah konfirmasi.

## Hasil yang diharapkan

- Akun operator baru dapat langsung login melalui `/login` dengan email dan kata sandi yang dibuat.
- Kasir yang dipetakan ke satu outlet hanya melihat dan bertransaksi pada outlet tersebut.

## Kendala umum

- **Tidak bisa menambah staf** — periksa kuota `max_users` pada paket. Hapus akun lama yang tidak digunakan atau lakukan upgrade paket.
- **Peran vertikal jasa gagal membuka `/admin/*`** — peran seperti Barber atau Mechanic hanya dirancang untuk area kerja operasional dasar. Berikan peran `supervisor` atau `manager` bila staf perlu mengakses inventaris atau produk.
- **Staf tidak bisa login setelah dicabut** — ubah status kembali ke **Authorized** melalui **Config**.
