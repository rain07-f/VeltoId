---
title: Glosarium
description: Istilah teknis dan label antarmuka yang dipakai di Velto POS beserta artinya dalam operasional toko.
category: mulai
order: 5
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Bab 17 Glosarium (halaman 85)'
screenshots: []
keywords:
  - glosarium
  - istilah
  - definisi
  - hpp
  - cogs
  - open bill
related:
  - pengenalan-velto-pos
  - tentang-dokumentasi
  - troubleshooting
---

Istilah berikut digunakan di seluruh dokumentasi dan pada antarmuka Velto POS. Sebagian istilah berasal dari konteks langganan dan platform; istilah tersebut dijelaskan untuk membantu membaca status akun, bukan sebagai panduan administrasi platform.

## Istilah operasional POS

| Istilah | Definisi |
| :--- | :--- |
| **ARR (*Annual Recurring Revenue*)** | Proyeksi pendapatan tahunan berulang dari langganan aktif, dihitung dari MRR × 12 bulan. |
| **BOM (*Bill of Materials* / Resep)** | Daftar takaran bahan baku penyusun satu unit varian produk jadi, dipakai untuk pengurangan stok otomatis dan perhitungan HPP. |
| **Cashier Workspace** | Tata letak antarmuka khusus kasir yang hanya menampilkan Dashboard, POS, Shift, dan Riwayat Transaksi. |
| **COGS / HPP (*Cost of Goods Sold*)** | Harga Pokok Penjualan, yaitu total biaya bahan baku atau harga modal dari setiap unit produk yang terjual. |
| **Company Owner** | Pemilik utama akun perusahaan yang memiliki wewenang eksklusif atas profil legal perusahaan, upgrade paket, dan faktur tagihan langganan. |
| **Direct Product** | Tipe produk jadi yang stoknya berkurang langsung per unit terjual, tanpa komposisi resep. |
| **Expected Cash** | Nominal uang tunai yang seharusnya ada di laci menurut sistem: modal awal + penjualan tunai − refund tunai + kas masuk − kas keluar. |
| **Force Close** | Penutupan shift secara paksa oleh pengawas atau admin ketika kasir lupa atau tidak dapat menutup shift sendiri. |
| **HMAC Signed URL** | Mekanisme keamanan tautan struk dan unduh PDF dengan tanda tangan kriptografi sehingga tautan tidak dapat dipalsukan. |
| **Kanban Board** | Papan visual manajemen tiket berbasis kolom status yang mendukung pemindahan kartu status secara *drag-and-drop*. |
| **Movement History Log** | Log pergerakan stok: penjualan, draft, penyesuaian manual, refund, dan transfer antar cabang. |
| **MRR (*Monthly Recurring Revenue*)** | Rata-rata pendapatan berulang bulanan yang dinormalisasi dari seluruh paket langganan berbayar aktif. |
| **Multi-Tenant** | Arsitektur aplikasi yang melayani banyak perusahaan (*tenant*) dalam satu instalasi dengan isolasi data antar perusahaan. |
| **Open Bill (*Draft Order*)** | Fitur khusus bisnis F&B untuk menyimpan pesanan meja yang belum dibayar sambil mereservasi stok bahannya. |
| **Outlet** | Lokasi fisik cabang toko atau gerai penjualan di bawah satu perusahaan. |
| **Pending Approval** | Status tutup shift yang tertahan karena selisih kas melebihi ambang toleransi dan menunggu persetujuan Supervisor atau Super Admin. |
| **POS58** | Standar printer struk thermal dengan gulungan kertas 58 mm dan lebar area cetak efektif 48 mm. |
| **Refund** | Pengembalian dana atas transaksi berstatus lunas (*paid*), disertai pemulihan stok dan penyesuaian arus kas laci. |
| **Safety Threshold** | Batas stok minimum per produk; stok pada atau di bawah angka ini ditandai sebagai *Low Stock / Critical*. |
| **Silent Printing** | Pencetakan struk langsung ke printer default tanpa dialog browser, memakai flag Chrome `--kiosk-printing`. |
| **SSO (*Single Sign-On*)** | Autentikasi sekali klik memakai penyedia identitas eksternal seperti Google OAuth 2.0. |
| **Tenant** | Perusahaan yang memiliki ruang kerja, data, dan pengguna terisolasi di dalam platform multi-tenant. |
| **Tripay** | Payment gateway pihak ketiga yang terintegrasi untuk memproses pembayaran nontunai: virtual account, QRIS, dan e-wallet. |
| **Turnstile** | Layanan verifikasi anti-bot Cloudflare pada halaman login dan reset kata sandi. |
| **Variance (Selisih Kas)** | Selisih antara uang tunai fisik yang dihitung saat tutup shift (*Actual Closing Cash*) dan hitungan sistem (*Expected Cash*). |
| **Void** | Pembatalan transaksi penjualan karena kesalahan input atau permintaan batal, yang turut memulihkan stok cabang. |
