# Velto POS — Laporan Pemetaan Dokumentasi

Peta internal antara pusat dokumentasi (`/docs/pos/`) dan manual pengguna sumber. Dokumen ini tidak
dipublikasikan di website.

- Sumber tunggal: `E:\Project App\POS-old\POS\docs\user-manual\VELTO-POS-USER-MANUAL.pdf`
  (85 halaman, 18 bab, teks berhasil diekstrak seluruhnya).
- Screenshot sumber: `E:\Project App\POS-old\POS\docs\user-manual\assets\screenshots\` (68 file).
- Konten terbit: `src/content/docs-pos/*.md` (31 artikel).
- Aset web: `public/images/docs/pos/*.webp` (resize 1440 px; struk 720/1100 px; tanpa crop/retouch).
- Versi manual: 1.0.0 · Versi aplikasi target: Velto POS v2.4 · Tanggal manual: 25 November 2026.

## Pemetaan bab PDF ke artikel web

| File PDF | Bab/Bagian | Artikel Web | Status |
| :--- | :--- | :--- | :--- |
| VELTO-POS-USER-MANUAL.pdf | Informasi Dokumen & Panduan Penggunaan Manual (hlm. 5) | `/docs/pos/tentang-dokumentasi/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 1 §1.1–1.2 — Gambaran umum & arsitektur peran | `/docs/pos/pengenalan-velto-pos/`, `/docs/pos/referensi-hak-akses/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 1 §1.3–1.4 — Jenis bisnis & ketergantungan paket | `/docs/pos/pengenalan-velto-pos/`, `/docs/pos/referensi-hak-akses/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 1 §1.5 — Setup checklist | `/docs/pos/checklist-setup-awal/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 2 §2.1–2.2 — Login & OTP | `/docs/pos/akses-dan-login/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 2 §2.3 — Registrasi bisnis baru & aktivasi | `/docs/pos/registrasi-bisnis-baru/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 2 §2.4–2.5 — Reset kata sandi & profil pribadi | `/docs/pos/akses-dan-login/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 2 §2.6 — Kendala login | `/docs/pos/akses-dan-login/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 3 §3.1–3.2 — Navigasi per peran & topbar | `/docs/pos/navigasi-antarmuka/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 3 §3.3–3.4 — Dashboard pengelola & kasir | `/docs/pos/dashboard/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 3 §3.5 — Legacy Command Center | `/docs/pos/dashboard/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 4 §4.1–4.3 (tab Umum & Profil, Outlet) | `/docs/pos/identitas-toko-dan-outlet/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 4 §4.3 (tab Pembayaran, Pajak, Laporan Otomatis) | `/docs/pos/pembayaran-pajak-dan-laporan-otomatis/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 4 §4.4 — Profil legal, langganan & faktur | `/docs/pos/profil-perusahaan-dan-langganan/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 4 §4.5 — Kendala pengaturan | `/docs/pos/identitas-toko-dan-outlet/`, `/docs/pos/pembayaran-pajak-dan-laporan-otomatis/`, `/docs/pos/profil-perusahaan-dan-langganan/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 5 — Manajemen staf, peran & aturan shift | `/docs/pos/staf-dan-peran/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 6 — Katalog produk, varian & kategori | `/docs/pos/katalog-produk/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 7 — Inventaris & transfer stok | `/docs/pos/stok-dan-transfer/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 9 §9.5 — Checkout & pembayaran | `/docs/pos/checkout-dan-pembayaran/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 9 §9.6 — Struk POS58, PDF & silent printing | `/docs/pos/struk-dan-cetak/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 9 §9.7 — Kendala transaksi POS | `/docs/pos/terminal-pos/`, `/docs/pos/checkout-dan-pembayaran/`, `/docs/pos/open-bill-fnb/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 10 §10.1–10.3 — Buka, pantau & tutup shift | `/docs/pos/buka-pantau-tutup-shift/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 10 §10.4–10.5 — Pengawasan shift & audit trail | `/docs/pos/pengawasan-shift-dan-audit/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 11 §11.1–11.4 — Riwayat, detail & cetak ulang | `/docs/pos/riwayat-transaksi/`, `/docs/pos/struk-dan-cetak/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 11 §11.5 — Refund & void | `/docs/pos/refund-dan-void/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 12 §12.2–12.3 — Pelanggan & loyalitas | `/docs/pos/pelanggan-dan-loyalitas/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 12 §12.4 — Pengeluaran operasional | `/docs/pos/pengeluaran-operasional/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 13 §13.1–13.3 — Laporan keuangan | `/docs/pos/laporan-keuangan/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 13 §13.4 — Laba rugi | `/docs/pos/laporan-laba-rugi/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 13 §13.5–13.6 — Performa staf & ekspor | `/docs/pos/laporan-performa-staf/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 14 — Layanan bantuan (tiket merchant) | `/docs/pos/layanan-bantuan-tiket/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 15 — Administrasi platform SaaS | — | Tidak dimigrasikan (di luar cakupan: `/platform/*`, audiens Platform Admin/Support) |
| VELTO-POS-USER-MANUAL.pdf | Bab 16 — Troubleshooting | `/docs/pos/troubleshooting/` | Selesai (10 baris kendala) |
| VELTO-POS-USER-MANUAL.pdf | Bab 17 — Glosarium | `/docs/pos/glosarium/` | Selesai (23 istilah manual + 3 istilah operasional) |

## Detail artikel dan screenshot

| Artikel (`/docs/pos/…`) | Kategori | Screenshot sumber |
| :--- | :--- | :--- |
| `pengenalan-velto-pos/` | Mulai | — |
| `registrasi-bisnis-baru/` | Mulai | `02-register-company.png` |
| `akses-dan-login/` | Mulai | `01-login-page.png`, `03-forgot-password.png`, `06-personal-profile.png` |
| `navigasi-antarmuka/` | Mulai | — |
| `glosarium/` | Mulai | — |
| `tentang-dokumentasi/` | Mulai | — |
| `checklist-setup-awal/` | Setup Awal | — |
| `dashboard/` | Dashboard | `04-dashboard-owner.png`, `05-dashboard-cashier.png` |
| `katalog-produk/` | Produk | `17-products-catalog.png`, `18-products-create.png`, `19-categories-modal.png` |
| `stok-dan-transfer/` | Inventaris | `20-inventory-products.png`, `21-inventory-adjust-modal.png`, `22-inventory-transfer-modal.png`, `23-inventory-movements.png` |
| `bahan-baku-dan-resep/` | Inventaris | `24-materials-catalog.png`, `25-materials-purchase-modal.png`, `26-recipes-builder.png` |
| `terminal-pos/` | Point of Sale | `27-pos-terminal.png`, `28-pos-variant-modal.png` |
| `checkout-dan-pembayaran/` | Point of Sale | `30-pos-checkout-cash.png`, `31-pos-checkout-qris.png` |
| `open-bill-fnb/` | Point of Sale | `29-pos-open-bill-modal.png` |
| `struk-dan-cetak/` | Point of Sale | `32-pos-success-modal.png`, `35-receipt-pos58-preview.png`, `35b-receipt-a4-preview.png` |

| `riwayat-transaksi/` | Pesanan | `33-orders-history.png`, `34-orders-detail.png` |
| `refund-dan-void/` | Pesanan | `36-orders-refund-modal.png`, `37-orders-refunded-detail.png` |
| `pelanggan-dan-loyalitas/` | Pelanggan | `43-customers-list.png`, `44-customers-loyalty-modal.png`, `45-loyalty-report.png` |
| `buka-pantau-tutup-shift/` | Shift | `38-shift-open.png`, `39-shift-current.png`, `40-shift-close.png` |
| `pengawasan-shift-dan-audit/` | Shift | `41-admin-shifts.png`, `42-admin-audit-trail.png` |
| `laporan-keuangan/` | Laporan | `47-reports-financial.png` |
| `laporan-laba-rugi/` | Laporan | `48-reports-profit-loss.png` |
| `laporan-performa-staf/` | Laporan | `49-reports-cashier-performance.png` |
| `pengeluaran-operasional/` | Laporan | `46-expenses-list.png` |
| `staf-dan-peran/` | Pengguna & Peran | `15-users-list.png`, `16-users-config-modal.png` |
| `referensi-hak-akses/` | Pengguna & Peran | — |
| `identitas-toko-dan-outlet/` | Pengaturan | `07-settings-general.png`, `08-settings-outlets.png` |
| `pembayaran-pajak-dan-laporan-otomatis/` | Pengaturan | `09-settings-payments.png`, `10-settings-tax-currency.png`, `11-settings-reports.png` |
| `profil-perusahaan-dan-langganan/` | Pengaturan | `12-account-subscription.png`, `13-account-billing.png`, `14-account-company.png` |
| `troubleshooting/` | Bantuan | — |
| `layanan-bantuan-tiket/` | Bantuan | `50-admin-tickets.png`, `51-admin-tickets-detail.png` |

## Materi yang tidak dimigrasikan

- **Bab 15 — Administrasi Platform SaaS (hlm. 73–83).** Tidak dimigrasikan karena brief membatasi
  dokumentasi pada aplikasi Velto POS untuk pengguna toko dan melarang dokumentasi Platform Admin.
  Bab ini juga memakai rute `/platform/*` yang terisolasi dari data operasional tenant.
- **Screenshot platform `52-platform-*.png` hingga `67-platform-audit.png` (16 file).** Hanya dipakai
  oleh Bab 15, sehingga tidak memiliki konteks pada artikel merchant.
- **Tidak ada materi POS yang belum dipetakan.** Seluruh 85 halaman PDF telah diekstrak dan setiap bab
  merchant di atas memiliki artikel tujuan.

## Pemrosesan screenshot

- Total screenshot sumber: 68. Yang dipakai di website: **52** (seluruh screenshot merchant, `01`–`51`
  ditambah `35b`).
- PNG sumber berukuran 2880 px (2× DPI). Salinan WebP diperkecil ke lebar 1440 px; pratinjau struk
  720 px dan 1100 px agar tidak di-upscale.
- Tidak ada crop, retouching, atau anotasi ulang. Screenshot berasal dari manual dan diambil pada
  database sandbox dengan data sintetis.
- Setiap `<figure>` memuat `alt`, caption bernomor sesuai manual, `width`/`height` intrinsic,
  `loading="lazy"`, dan pembuka lightbox.

## Batasan yang tetap didokumentasikan

1. `Manage Discounts` hanya-baca; belum ada formulir tambah/ubah/hapus promo.
2. Laporan loyalitas belum memiliki tombol ekspor.
3. Tier membership dapat diubah parameter `min_points`/`benefit`, tetapi tidak dapat ditambah/dihapus.
4. Checkout POS hanya menampilkan empat kanal: Tunai, Transfer Bank, QRIS, Gateway (Tripay).
5. QRIS manual menampilkan ikon statis dan payload teks, bukan matriks QR yang dapat dipindai.
6. Kas In / Kas Out hanya tersedia melalui Command Center.
7. Tabel pengeluaran dan rekening bank belum memiliki edit inline.
8. Refund/Void hanya tampil untuk order berstatus `paid`.
9. Face capture saat tutup shift memakai input teks, bukan kamera.
10. Registrasi, langganan, dan tiket bantuan merchant tercakup; pengelolaan platform tetap dikecualikan.

## Alur pemeliharaan

1. Perbarui manual PDF atau `source/*.md` di repositori POS lebih dahulu.
2. Sesuaikan artikel `src/content/docs-pos/*.md` yang memetakan bab tersebut dan pertahankan label
   antarmuka sesuai aplikasi.
3. Tambahkan atau ganti screenshot di `public/images/docs/pos/`, lalu perbarui `width`/`height`,
   `alt`, caption, dan daftar `screenshots` pada frontmatter.
4. Perbarui `updated`, `source`, dan `related` pada frontmatter.
5. Jalankan `npm run build` lalu `node scripts/verify-docs.mjs` untuk memeriksa rute, gambar, daftar isi,
   indeks pencarian, sitemap, dan metadata SEO.

| VELTO-POS-USER-MANUAL.pdf | Bab 8 — Bahan baku (HPP) & resep | `/docs/pos/bahan-baku-dan-resep/` | Selesai |
| VELTO-POS-USER-MANUAL.pdf | Bab 9 §9.1–9.4 — Terminal POS & Open Bill | `/docs/pos/terminal-pos/`, `/docs/pos/open-bill-fnb/` | Selesai |
