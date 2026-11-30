---
title: Refund & Void
description: Prosedur pembatalan transaksi lunas, alasan otorisasi, serta dampak otomatis pada status order, stok, dan kas laci.
category: pesanan
order: 2
updated: '2026-11-25'
source: 'user-manual/source/11-riwayat-transaksi-dan-refund.md §11.5'
screenshots:
  - 36-orders-refund-modal.png
  - 37-orders-refunded-detail.png
keywords:
  - refund
  - void
  - batal
  - pengembalian dana
  - stok kembali
related:
  - riwayat-transaksi
  - buka-pantau-tutup-shift
  - troubleshooting
---

Refund dan void dipakai ketika terjadi kesalahan input kasir atau pelanggan meminta pengembalian dana setelah transaksi selesai. Keduanya hanya tersedia untuk transaksi berstatus **Paid** dan hanya dapat dijalankan peran pengawas.

## Hak akses

- **Super Admin, Manager, dan Supervisor** dapat memproses refund maupun void.
- **Kasir tidak memiliki akses** ke tindakan ini.

## Prosedur refund / void

1. Pastikan Anda login sebagai Super Admin, Manager, atau Supervisor.
2. Buka transaksi berstatus **Paid** melalui `/orders`, lalu klik **Detail** (`/orders/{id}`) atau gunakan tombol **Refund / Void** pada daftar riwayat.
3. Klik **Refund / Void** untuk membuka modal konfirmasi.
4. Pilih jenis tindakan:
   - **Refund** — pengembalian dana atas transaksi yang sudah lunas.
   - **Void** — pembatalan transaksi lunas karena kesalahan pencatatan.
5. Masukkan **Alasan Pembatalan / Refund** secara jelas dan rinci. Kolom ini wajib diisi untuk keperluan audit keuangan.
6. Klik tombol konfirmasi proses.

<figure class="doc-figure">
  <img src="/images/docs/pos/36-orders-refund-modal.webp" alt="Modal konfirmasi refund dan void dengan pilihan jenis tindakan serta kolom alasan otorisasi" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.5 — Modal konfirmasi Refund / Void pada transaksi lunas yang membutuhkan alasan otorisasi.</figcaption>
</figure>

<figure class="doc-figure">
  <img src="/images/docs/pos/37-orders-refunded-detail.webp" alt="Detail transaksi setelah refund dengan status refunded dan penanda pada riwayat serta nota" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.6 — Status transaksi berubah menjadi refunded disertai penanda pada riwayat dan nota.</figcaption>
</figure>

## Dampak otomatis setelah disetujui

- **Status transaksi** berubah menjadi **Refunded** atau **Voided**. Nota cetak POS58 berikutnya menampilkan banner `*** REFUNDED ***`, dan PDF A4 menampilkan kotak peringatan pengembalian dana.
- **Pemulihan stok otomatis** — kuantitas produk *Direct* maupun bahan baku penyusun resep dikembalikan ke stok cabang secara atomik dan idempoten.
- **Penyesuaian laci kas shift** — untuk transaksi lunas, sistem mencatat transaksi negatif (`transaction_type = refund`) pada shift terkait sehingga *Expected Cash* tetap akurat.
- **Pencegahan duplikasi** — transaksi yang sudah di-refund atau di-void tidak dapat diproses ulang.

> **Penting**
> Refund tunai mengurangi uang yang seharusnya ada di laci. Pastikan kasir mencatat pengeluaran uang tunai tersebut agar perhitungan tutup shift tidak menghasilkan selisih yang tidak terjelaskan.

## Kendala umum

- **Tombol Refund / Void tidak muncul** — transaksi belum berstatus `paid`, atau akun Anda tidak memiliki peran pengawas.
- **Refund ditolak karena sudah pernah diproses** — transaksi bersifat idempoten; periksa status pada riwayat sebelum mengulang.
- **Stok tidak kembali** — periksa **Movement History Log** untuk memastikan mutasi pembatalan tercatat pada outlet yang benar.
