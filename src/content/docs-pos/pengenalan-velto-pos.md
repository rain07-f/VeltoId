---
title: Pengenalan Velto POS
description: Gambaran umum Velto POS, cakupan peran tingkat toko, pengaruh jenis bisnis, dan fitur yang bergantung pada paket langganan.
category: mulai
order: 1
updated: '2026-11-25'
source: 'user-manual/source/01-pengenalan-velto-pos.md §1.1–1.5'
screenshots: []
keywords:
  - pengenalan
  - multi-tenant
  - jenis bisnis
  - business type
  - paket langganan
related:
  - registrasi-bisnis-baru
  - akses-dan-login
  - checklist-setup-awal
  - tentang-dokumentasi
---

**Velto POS** adalah aplikasi kasir (*Point of Sale*) dan manajemen operasional bisnis berbasis cloud dengan arsitektur **multi-tenant**. Setiap perusahaan memiliki ruang kerja, data produk, cabang (*outlet*), daftar pelanggan, riwayat transaksi, dan laporan keuangan yang terpisah dari perusahaan lain.

Aplikasi ini menyatukan pekerjaan meja kasir dengan pengawasan inventaris, perhitungan Harga Pokok Penjualan (HPP), pengendalian shift, hingga pelaporan laba rugi.

## Apa yang bisa dilakukan dengan Velto POS

- Melayani transaksi di terminal POS: memilih produk, mengatur varian dan kuantitas, menautkan pelanggan, menerapkan kupon, lalu menerima pembayaran tunai atau nontunai.
- Menyimpan pesanan meja sebagai **Open Bill** pada bisnis F&B tanpa kehilangan stok yang sudah direservasi.
- Memantau stok produk jadi dan bahan baku per outlet, termasuk penyesuaian stok, transfer antar cabang, dan riwayat mutasi.
- Menghitung HPP dari resep bahan baku sehingga margin produk dapat diketahui sejak sebelum penjualan.
- Mencatat shift kasir, menghitung pecahan uang fisik saat tutup shift, dan menindaklanjuti selisih kas.
- Mencetak struk thermal **POS58** dan invoice **PDF A4**, serta mengirim struk digital bila paket mendukung.
- Meninjau riwayat transaksi, memproses refund atau void dengan pengembalian stok otomatis.
- Menyusun laporan keuangan, laba rugi, performa kasir, dan pengeluaran operasional.

## Cakupan dokumentasi ini

Panduan ini membahas **aplikasi Velto POS untuk pengguna toko**, mulai dari registrasi perusahaan, pengaturan dan langganan, operasional kasir, hingga tiket bantuan merchant. Administrasi platform SaaS—pengelolaan tenant lintas perusahaan, paket langganan platform, voucher, keuangan SaaS, dan pengaturan infrastruktur pusat—tidak termasuk dalam cakupan. Batas lengkapnya dijelaskan pada [Tentang Dokumentasi](/docs/pos/tentang-dokumentasi/).

## Peran tingkat toko

Velto POS membedakan akses pengguna berdasarkan peran. Rincian lengkap setiap batas akses dibahas pada [Referensi Hak Akses](/docs/pos/referensi-hak-akses/).

| Peran | Fokus pekerjaan |
| :--- | :--- |
| **Company Owner** | Seluruh akses Super Admin, ditambah profil legal perusahaan, upgrade paket langganan, dan riwayat faktur tagihan. |
| **Super Admin** | Mengelola produk, stok, bahan baku, shift, staf, pelanggan, loyalitas, laporan keuangan, dan pengaturan toko. |
| **Manager** | Mengelola produk, stok, transfer stok, bahan baku, pengeluaran, memantau shift, dan memproses refund/void. Tidak dapat membuka pengaturan toko, manajemen staf, atau laporan laba rugi. |
| **Supervisor** | Hampir setara Manager, ditambah kewenangan menyetujui tutup shift yang memiliki selisih kas. |
| **Cashier (Kasir)** | Mengakses dashboard kasir, terminal POS (wajib membuka shift), status shift, dan riwayat transaksi outletnya. |

> **Catatan**
> Pada beberapa jenis bisnis jasa, aplikasi mengenal peran pelaksana seperti *Barber*, *Laundry Operator*, *Washer*, *Mechanic*, atau *Technician*. Akun dengan peran tersebut hanya diarahkan ke area kerja operasional dasar (`Dashboard`, `POS`, `Orders`, `Shift`) dan tidak memiliki akses ke menu manajemen `/admin/*`.

## Pengaruh jenis bisnis

Jenis usaha yang dipilih saat perusahaan didaftarkan menentukan istilah antarmuka dan fitur khusus di layar kasir:

- **F&B (`fnb`)**: mengaktifkan **Open Bill / Draft Pesanan** untuk menyimpan tagihan meja, serta memunculkan modul bahan baku HPP.
- **Retail (`retail`)**: mengaktifkan dukungan **scan barcode** dan **multi-satuan** (misalnya pcs, lusin, karton) saat bertransaksi.
- **Bisnis jasa (`barbershop_salon`, `laundry`, `car_wash`, `bengkel_vehicle_service`, `electronic_service`, `others`)**: menambahkan kolom isian khusus saat checkout sesuai bidangnya, misalnya staf pelaksana, berat cucian, nomor plat kendaraan, atau nomor seri perangkat.

## Fitur yang mengikuti paket langganan

Sebagian modul aktif secara otomatis mengikuti paket langganan perusahaan. Jika sebuah menu tidak muncul, periksa dulu paket yang aktif sebelum menganggapnya sebagai gangguan.

- Manajemen shift dan rekonsiliasi (`has_shift_management`)
- Bahan baku dan resep HPP (`has_hpp`)
- Transfer stok antar cabang (`has_stock_transfer`)
- Manajemen produk massal dan arsip (`has_bulk_management`)
- Pengeluaran operasional (`has_expense_management`)
- Direktori pelanggan dan laporan loyalitas (`has_customer_list`, `has_loyalty_report`)
- Laporan keuangan, laba rugi, dan performa staf (`has_simple_finance_report`, `has_staff_analytics`)
- Struk digital WhatsApp dan email (`has_digital_receipts`)

> **Penting**
> Dokumentasi ini menjelaskan perilaku aplikasi, bukan isi paket langganan. Ketersediaan modul pada akun Anda tetap ditentukan oleh paket yang diaktifkan administrator platform.

## Urutan persiapan yang disarankan

Agar kasir dapat langsung berjualan tanpa kendala, selesaikan persiapan pada urutan berikut:

1. **Pastikan akun dan perusahaan aktif**, lalu masuk ke aplikasi. Lihat [Registrasi Bisnis Baru](/docs/pos/registrasi-bisnis-baru/) dan [Akses & Login](/docs/pos/akses-dan-login/).
2. **Atur identitas toko, outlet, pajak, dan metode pembayaran** melalui menu **Settings**. Lihat [Identitas Toko & Outlet](/docs/pos/identitas-toko-dan-outlet/) dan [Pembayaran, Pajak & Laporan Otomatis](/docs/pos/pembayaran-pajak-dan-laporan-otomatis/).
3. **Siapkan bahan baku** bila HPP aktif. Lihat [Bahan Baku & Resep (HPP)](/docs/pos/bahan-baku-dan-resep/).
4. **Buat kategori dan produk**, lalu atur stok awal atau resepnya. Lihat [Katalog Produk](/docs/pos/katalog-produk/) dan [Stok & Transfer](/docs/pos/stok-dan-transfer/).
5. **Daftarkan akun staf dan kasir**, lalu petakan ke outlet yang tepat. Lihat [Staf & Aturan Shift](/docs/pos/staf-dan-peran/).
6. **Mulai operasional harian**: buka shift, layani transaksi di POS, lalu tutup shift di akhir jam kerja. Lihat [Buka, Pantau & Tutup Shift](/docs/pos/buka-pantau-tutup-shift/).

Ringkasan langkah di atas juga tersedia sebagai [Checklist Setup Awal](/docs/pos/checklist-setup-awal/).
