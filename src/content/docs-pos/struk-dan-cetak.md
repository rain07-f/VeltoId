---
title: Struk & Cetak
description: Mencetak struk thermal POS58, mengunduh invoice PDF A4, mengirim struk digital, dan menyiapkan silent printing di terminal kasir.
category: pos
order: 4
updated: '2026-11-25'
source: 'user-manual/source/09-operasional-pos-dan-checkout.md §9.6; 11-riwayat-transaksi-dan-refund.md §11.4'
screenshots:
  - 32-pos-success-modal.png
  - 35-receipt-pos58-preview.png
  - 35b-receipt-a4-preview.png
keywords:
  - struk
  - cetak
  - printer
  - pos58
  - pdf
  - whatsapp
  - silent printing
related:
  - checkout-dan-pembayaran
  - riwayat-transaksi
  - troubleshooting
---

Setelah pembayaran berhasil, dialog **Transaksi Berhasil** menampilkan nomor faktur, total akhir, jumlah diterima, dan kembalian, beserta pilihan output struk.

<figure class="doc-figure">
  <img src="/images/docs/pos/32-pos-success-modal.webp" alt="Modal transaksi berhasil dengan nomor faktur, total, kembalian, serta pilihan cetak struk, unduh PDF, WhatsApp, dan email" width="1440" height="900" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 9.6 — Modal Transaksi Berhasil dengan pilihan Print Receipt, Unduh PDF, WhatsApp, dan Email.</figcaption>
</figure>

## Pilihan output struk

- **Print Receipt** — mencetak nota thermal **POS58** (kertas 58 mm, lebar area cetak 48 mm) melalui iframe cetak otomatis browser. Nama produk panjang dibungkus agar tidak menabrak harga.
- **Unduh PDF** — membuka bukti transaksi berformat **PDF A4 full-width**, cocok untuk faktur pelanggan korporasi atau arsip administrasi.
- **WhatsApp / Email** — mengirim tautan struk digital resmi ke nomor WhatsApp atau alamat email pelanggan. Membutuhkan fitur `has_digital_receipts` pada paket.

## Perbandingan tampilan struk

<figure class="doc-figure">
  <img src="/images/docs/pos/35-receipt-pos58-preview.webp" alt="Pratinjau struk thermal POS58 dengan nama item panjang yang dibungkus rapi dan margin aman pemotong kertas" width="720" height="1277" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.3 — Pratinjau thermal POS58 (58 mm / area cetak 48 mm) dengan wrapping nama item panjang.</figcaption>
</figure>

<figure class="doc-figure">
  <img src="/images/docs/pos/35b-receipt-a4-preview.webp" alt="Pratinjau invoice PDF A4 full-width dengan tabel terstruktur dan status pembayaran" width="1100" height="1369" loading="lazy" decoding="async" data-zoom="true" />
  <figcaption>Gambar 11.4 — Tata letak invoice PDF A4 full-width dengan tabel terstruktur dan status pembayaran.</figcaption>
</figure>

## Menyiapkan silent printing printer POS58

Agar kasir dapat mencetak tanpa dialog print berulang kali:

1. Hubungkan printer thermal **POS58** (USB/Bluetooth) dan instal driver resminya.
2. Pada **Control Panel → Devices and Printers** (Windows), klik kanan printer POS58 lalu pilih **Set as default printer**.
3. Buka **Printing Preferences**, atur ukuran kertas ke **58 mm** (58×210 mm atau Roll) dan margin ke **0 mm / None**.
4. Buat pintasan Google Chrome khusus kasir dengan menambahkan parameter berikut pada target aplikasi:

```text
"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk-printing --app=https://domain-pos-anda.com/pos
```

5. Jalankan terminal kasir dari pintasan tersebut. Saat kasir menekan **Print Receipt**, Chrome langsung meneruskan cetakan ke printer default POS58.

> **Catatan**
> Contoh domain pada perintah di atas hanya ilustrasi. Ganti dengan alamat aplikasi Velto POS yang Anda gunakan.

## Mencetak ulang dari riwayat transaksi

Struk yang sama dapat dicetak ulang dari halaman detail transaksi (`/orders/{id}`). Tautan pratinjau cetak menyediakan pengalih lebar kertas **58 mm (POS58)** dan **80 mm** serta tombol **Cetak Nota**. Seluruh tautan struk ditandatangani secara kriptografis agar tidak dapat dimodifikasi antar transaksi.

## Kendala umum

- **Hasil cetak terpotong di pinggir** — periksa ukuran kertas driver (harus 58 mm) dan margin (0 mm).
- **Dialog print terus muncul** — jalankan Chrome dengan flag `--kiosk-printing`.
- **Halaman `403 Invalid signature`** — gunakan tombol **Print Receipt** atau **Unduh PDF** dari detail transaksi; jangan mengubah path URL secara manual.
- **Tombol WhatsApp/Email tidak tampil** — paket langganan belum mengaktifkan `has_digital_receipts`.
