---
title: Referensi Hak Akses
description: Matriks peran tingkat toko, batas akses per modul, pengaruh jenis bisnis, dan fitur yang mengikuti paket langganan.
category: pengguna
order: 2
updated: '2026-11-25'
source: 'user-manual/source/01-pengenalan-velto-pos.md §1.2–1.4; FEATURE-INVENTORY.md §1–2'
screenshots: []
keywords:
  - hak akses
  - role
  - izin
  - permission
  - supervisor
  - manager
related:
  - staf-dan-peran
  - navigasi-antarmuka
  - profil-perusahaan-dan-langganan
  - layanan-bantuan-tiket
---

Halaman ini merangkum batas akses yang berlaku di aplikasi Velto POS. Gunakan sebagai rujukan cepat saat menentukan peran untuk anggota tim.

## Peran tingkat toko

| Peran | Akses utama | Batasan |
| :--- | :--- | :--- |
| **Company Owner** (`is_owner = true`) | Seluruh akses Super Admin, ditambah profil legal perusahaan, upgrade paket langganan, dan riwayat faktur tagihan. | Fitur kepemilikan hanya berlaku untuk akun pemilik; akun Super Admin non-pemilik menerima **403** saat mengubah profil legal atau paket. |
| **Super Admin** (`super_admin`) | POS, produk, inventaris, bahan baku, shift, staf, pelanggan, loyalitas, pengeluaran, laporan keuangan, dan pengaturan toko. | — |
| **Manager** (`manager`) | POS, riwayat transaksi, refund/void, Command Center, pemantauan shift dan force close, audit trail, produk, kategori, inventaris, transfer stok, bahan baku/resep, pengeluaran. | Tidak dapat membuka manajemen staf, pelanggan, diskon/loyalitas, laporan keuangan/P&L, dan pengaturan toko. |
| **Supervisor** (`supervisor`) | Hampir setara Manager, ditambah kewenangan menyetujui shift berselisih kas. | Tidak memiliki akses Command Center pada peluncur dashboard. |
| **Cashier** (`cashier`) | Dashboard kasir, terminal POS (wajib shift aktif), buka/pantau/tutup shift, riwayat transaksi outlet sendiri. | Tidak dapat melakukan refund/void atau membuka modul `/admin/*`. |
| **Peran vertikal jasa** (`barber`, `laundry_operator`, `washer`, `mechanic`, `technician`) | Area kerja operasional dasar: dashboard, POS, orders, dan shift. | Tidak memiliki akses ke menu manajemen `/admin/*`. |

> **Catatan**
> Peran Platform Admin dan Platform Support berada di area administrasi platform SaaS dan tidak dibahas dalam dokumentasi produk ini.

## Akses per modul

| Modul | Super Admin | Manager | Supervisor | Kasir |
| :--- | :---: | :---: | :---: | :---: |
| Dashboard | ✓ | ✓ | ✓ | ✓ (tampilan kasir) |
| Terminal POS (`/pos`) | ✓ | ✓ | ✓ | ✓ (wajib shift) |
| Riwayat transaksi (`/orders`) | ✓ | ✓ | ✓ | ✓ (outlet sendiri) |
| Refund / Void | ✓ | ✓ | ✓ | — |
| Produk & kategori | ✓ | ✓ | ✓ | — |
| Inventaris & transfer stok | ✓ | ✓ | ✓ | — |
| Bahan baku & resep | ✓ | ✓ | ✓ | — |
| Shift & persetujuan selisih | ✓ | ✓ (tanpa approve) | ✓ | Shift sendiri |
| Audit trail | ✓ | ✓ | ✓ | — |
| Pelanggan & loyalitas | ✓ | — | — | — |
| Pengeluaran | ✓ | ✓ | ✓ | — |
| Laporan keuangan & laba rugi | ✓ | — | — | — |
| Performa staf | ✓ | — | — | — |
| Staf & peran | ✓ | — | — | — |
| Pengaturan toko | ✓ | — | — | — |
| Profil perusahaan, langganan & faktur | ✓ (khusus Company Owner) | — | — | — |
| Tiket bantuan (`/admin/tickets`) | ✓ | ✓ | ✓ | — |

> **Penting**
> Batas akses dapat berbeda bila paket langganan tidak mengaktifkan modul terkait. Menu yang tidak tersedia karena paket akan tampak sama seperti menu yang tidak tersedia karena peran. Profil legal perusahaan, upgrade paket, dan riwayat faktur hanya dapat diubah akun **Company Owner** (`is_owner = true`); Super Admin non-pemilik menerima kode **403**.

## Pengaruh jenis bisnis

| Jenis bisnis | Fitur khusus |
| :--- | :--- |
| `fnb` | **Open Bill / Draft Order**, modul bahan baku HPP. |
| `retail` | **Scan barcode** dan **multi-satuan** (pcs, lusin, karton). |
| `barbershop_salon` | Kolom checkout `staff_id`, `service_mode`, `service_duration`. |
| `laundry` | Kolom checkout `weight_kg`, `due_date`, `delivery_mode`, `delivery_address`. |
| `car_wash` | Kolom checkout `vehicle_type`, `plate_number`, `queue_number`. |
| `bengkel_vehicle_service` | Kolom checkout `vehicle_type`, `plate_number`, `vehicle_brand`, `complaint`, `technician_id`. |
| `electronic_service` | Kolom checkout `device_type`, `device_brand`, `serial_number`, `complaint`, `technician_id`. |
| `others` | Standar POS tanpa kolom khusus. |

## Fitur yang mengikuti paket

- `has_shift_management` — pemantauan dan persetujuan shift.
- `has_hpp` — bahan baku dan resep.
- `has_stock_transfer` — transfer stok antar cabang.
- `has_bulk_management` — arsip dan hapus produk massal.
- `has_expense_management` — pencatatan pengeluaran.
- `has_customer_list`, `has_loyalty_report` — pelanggan dan laporan loyalitas.
- `has_simple_finance_report`, `has_staff_analytics` — laporan keuangan dan performa staf.
- `has_digital_receipts` — struk digital WhatsApp dan email.
- `has_face_capture` — verifikasi foto saat buka shift.
