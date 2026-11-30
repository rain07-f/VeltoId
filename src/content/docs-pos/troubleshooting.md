---
title: Troubleshooting
description: Kendala umum pada login, terminal POS, stok, shift, cetak struk, pembayaran gateway, akses pemilik, dan aktivasi langganan beserta langkah penanganannya.
category: bantuan
order: 1
updated: '2026-11-25'
source: 'user-manual/VELTO-POS-USER-MANUAL.pdf Bab 16 (halaman 84)'
screenshots: []
keywords:
  - troubleshooting
  - error
  - kendala
  - masalah
  - perbaikan
related:
  - buka-pantau-tutup-shift
  - struk-dan-cetak
  - refund-dan-void
  - profil-perusahaan-dan-langganan
  - layanan-bantuan-tiket
---

Halaman ini merangkum kendala yang paling sering terjadi beserta penyebab dan langkah penanganannya. Langkah disusun berdasarkan validasi alur aplikasi; tidak ada jaminan hasil bila penyebabnya berbeda.

## Ringkasan cepat

| Masalah | Kemungkinan penyebab | Tindakan |
| :--- | :--- | :--- |
| Kasir tidak bisa masuk `/pos` atau selalu diarahkan ke form buka shift | Kasir wajib memiliki shift berstatus **Open** di outlet tempatnya bertugas. | Klik **Open Shift Now**, pilih outlet, isi modal awal, lalu submit. |
| Produk `Recipe` berstok `0` di POS | Bahan baku penyusun habis, atau varian belum memiliki resep. | Periksa **Recipe** pada varian di `/admin/products`, lalu **Restock** bahan baku di `/admin/materials`. |
| Tombol konfirmasi tutup shift tidak bisa diklik | Total hitungan fisik pecahan masih **Rp 0**. | Masukkan minimal satu pecahan pada tabel **Physical Denomination Count**. Jika laci benar-benar kosong, minta Supervisor melakukan **Force Close**. |
| Status tutup shift menjadi `Pending Approval` | Selisih kas `>= Rp 100.000` atau `>= 0,5%` dari *Expected Cash*. | Minta Supervisor atau Super Admin meninjau dan menekan **Approve** di `/admin/shifts`. |
| Menu `Transfer Stock`, `Materials`, atau `Reports` tidak muncul | Dibatasi peran, fitur paket, atau membutuhkan lebih dari satu outlet aktif. | Periksa peran di **Staff & Roles** dan fitur paket (`has_stock_transfer`, `has_hpp`, `has_simple_finance_report`). |
| Cetak struk POS58 terpotong atau dialog print terus muncul | Margin bukan 0 mm, ukuran kertas bukan 58 mm, atau Chrome tanpa flag kiosk printing. | Atur printer default, kertas 58 mm, margin None, dan jalankan Chrome dengan `--kiosk-printing`. |
| Muncul `403 Invalid signature` saat membuka URL cetak | Tanda tangan HMAC hanya berlaku untuk URL yang diterbitkan sistem. | Gunakan tombol **Print Receipt** atau **Unduh PDF** dari detail transaksi, jangan mengubah path URL. |
| Pembayaran Tripay tetap `Pending` | Callback webhook belum masuk. | Buka `/orders/{id}` lalu klik **Cek Status Gateway**. |
| `403` saat membuka atau mengubah Profil Perusahaan, Upgrade Paket, atau Faktur | Tindakan tersebut dibatasi untuk akun **Company Owner** (`is_owner = true`). | Masuk menggunakan akun pemilik yang didaftarkan pertama kali saat perusahaan dibuat. |
| Akun tertahan di `/billing/pending` atau `/billing/suspended` | Tagihan aktivasi paket berbayar belum lunas, atau masa langganan kedaluwarsa/ditangguhkan. | Klik **Selesaikan Pembayaran Sekarang** pada halaman pending, atau gunakan kontak WhatsApp/Email bantuan pada halaman suspended. |

## Detail penanganan

### Kasir tidak bisa membuka terminal POS

1. Buka dashboard kasir dan periksa **My Shift Status**.
2. Jika tertulis *No Shift*, klik **Open Shift Now** atau buka `/shift/open`.
3. Pilih outlet yang benar, isi **Opening Cash**, lalu submit.
4. Buka kembali `/pos`.

Jika status shift sudah *Active* tetapi POS tetap mengalihkan, periksa apakah outlet shift sama dengan outlet tempat kasir ditugaskan.

### Produk resep tidak tersedia

1. Buka `/admin/products`, cari produk, lalu buka variannya dan klik **Recipe**.
2. Pastikan setiap bahan baku memiliki jumlah pemakaian.
3. Buka `/admin/materials` pada outlet terkait dan lakukan **Restock** bahan yang kosong.
4. Muat ulang terminal POS.

### Selisih kas saat tutup shift

1. Pastikan penghitungan fisik dilakukan ulang dan seluruh pecahan dimasukkan.
2. Bandingkan **Expected Cash** dengan uang fisik. Periksa juga refund tunai dan kas keluar selama shift.
3. Jika selisih memang melebihi toleransi, serahkan persetujuan kepada Supervisor atau Super Admin.
4. Manager tidak dapat menyetujui selisih shift di backend meskipun dapat melihat detail shift.

### Masalah cetak struk

1. Pastikan printer POS58 menjadi **default printer**.
2. Atur ukuran kertas 58 mm dan margin 0 mm pada driver.
3. Jalankan Chrome melalui pintasan dengan `--kiosk-printing`.
4. Untuk mencetak ulang, gunakan detail transaksi agar tautan bertanda tangan tetap valid.

### Pembayaran gateway belum lunas

1. Buka `/orders/{id}` untuk transaksi terkait.
2. Klik **Cek Status Gateway**.
3. Jika status tetap `pending`, periksa status transaksi pada dashboard Tripay dan pastikan mode (Sandbox/Production) sesuai.

### Akses ditolak pada profil perusahaan atau upgrade paket

1. Pastikan akun yang dipakai adalah **Company Owner**, bukan Super Admin biasa.
2. Buka `/admin/account/company`, `/admin/account/subscription`, atau `/admin/account/billing` dari akun pemilik.
3. Jika akun pemilik tidak diketahui, hubungi pemilik usaha yang didaftarkan pertama kali saat perusahaan dibuat.

### Akun tertahan pada halaman aktivasi langganan

1. Bila muncul halaman **Akun Dalam Proses Aktivasi** (`/billing/pending`), klik **Selesaikan Pembayaran Sekarang** dan selesaikan tagihan sebelum masa berlaku 24 jam berakhir.
2. Bila muncul halaman **Akses Akun Ditangguhkan** (`/billing/suspended`), gunakan tombol WhatsApp atau Email bantuan platform untuk menanyakan status langganan.
3. Setelah pembayaran lunas, perusahaan aktif otomatis dan dashboard dapat dibuka kembali.

### Menu tidak muncul

1. Pastikan peran akun sesuai kebutuhan modul (lihat [Referensi Hak Akses](/docs/pos/referensi-hak-akses/)).
2. Periksa fitur paket yang aktif.
3. Untuk transfer stok, pastikan ada minimal dua outlet aktif.

> **Penting**
> Dokumentasi ini tidak menjanjikan solusi untuk semua pesan kesalahan. Jika langkah di atas tidak menyelesaikan masalah, buka [Layanan Bantuan (Tiket)](/docs/pos/layanan-bantuan-tiket/) dari dashboard toko dengan menyertakan nama outlet, waktu kejadian, nomor faktur, dan tangkapan layar pesan kesalahan. Anda juga dapat menghubungi Velto melalui [halaman kontak](/company/contact/).
