import { getCollection, type CollectionEntry } from 'astro:content';

export type DocEntry = CollectionEntry<'docsPos'>;
export type DocCategoryId = DocEntry['data']['category'];

export interface DocCategory {
  id: DocCategoryId;
  title: string;
  description: string;
}

/**
 * Sidebar categories, in reading order. Categories without published articles
 * are filtered out automatically, so the navigation never shows empty groups.
 */
export const DOC_CATEGORIES: DocCategory[] = [
  {
    id: 'mulai',
    title: 'Mulai',
    description: 'Pengenalan produk, registrasi perusahaan, akses akun, dan cara membaca antarmuka Velto POS.',
  },
  {
    id: 'setup-awal',
    title: 'Setup Awal',
    description: 'Urutan persiapan yang perlu diselesaikan sebelum kasir mulai berjualan.',
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Arti setiap metrik dan pintasan modul pada halaman dashboard.',
  },
  {
    id: 'produk',
    title: 'Produk',
    description: 'Katalog, kategori, varian, harga, dan status produk.',
  },
  {
    id: 'inventaris',
    title: 'Inventaris',
    description: 'Stok per outlet, penyesuaian, transfer cabang, bahan baku, dan resep HPP.',
  },
  {
    id: 'pos',
    title: 'Point of Sale',
    description: 'Alur transaksi kasir dari memilih produk sampai mencetak struk.',
  },
  {
    id: 'pesanan',
    title: 'Pesanan',
    description: 'Riwayat transaksi, cetak ulang, refund, dan void.',
  },
  {
    id: 'pelanggan',
    title: 'Pelanggan',
    description: 'Direktori pelanggan, poin loyalitas, dan laporan membership.',
  },
  {
    id: 'shift',
    title: 'Shift',
    description: 'Buka dan tutup shift, rekonsiliasi kas, persetujuan selisih, dan audit trail.',
  },
  {
    id: 'laporan',
    title: 'Laporan',
    description: 'Laporan keuangan, laba rugi, performa staf, dan pengeluaran operasional.',
  },
  {
    id: 'pengguna',
    title: 'Pengguna & Peran',
    description: 'Akun staf, aturan shift, dan batas akses tiap peran.',
  },
  {
    id: 'pengaturan',
    title: 'Pengaturan',
    description: 'Identitas toko, outlet, metode pembayaran, pajak, laporan terjadwal, serta profil perusahaan dan langganan.',
  },
  {
    id: 'bantuan',
    title: 'Bantuan',
    description: 'Tiket bantuan, kendala yang paling sering terjadi, dan langkah penanganannya.',
  },
];

export const DOCS_BASE = '/docs/pos/';

export function docPath(id: string): string {
  return `${DOCS_BASE}${id}/`;
}

export function getCategory(id: DocCategoryId): DocCategory {
  const category = DOC_CATEGORIES.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown documentation category: ${id}`);
  return category;
}

const categoryOrder = new Map(DOC_CATEGORIES.map((category, index) => [category.id, index]));

export function sortDocs(docs: DocEntry[]): DocEntry[] {
  return [...docs].sort((a, b) => {
    const orderA = categoryOrder.get(a.data.category) ?? 99;
    const orderB = categoryOrder.get(b.data.category) ?? 99;
    if (orderA !== orderB) return orderA - orderB;
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return a.data.title.localeCompare(b.data.title, 'id');
  });
}

export interface DocGroup {
  category: DocCategory;
  docs: DocEntry[];
}

export async function getDocs(): Promise<DocEntry[]> {
  const docs = await getCollection('docsPos');
  return sortDocs(docs);
}

export async function getDocGroups(): Promise<DocGroup[]> {
  const docs = await getDocs();
  return DOC_CATEGORIES.map((category) => ({
    category,
    docs: docs.filter((doc) => doc.data.category === category.id),
  })).filter((group) => group.docs.length > 0);
}

export interface StartHereItem {
  doc: DocEntry;
  blurb: string;
}

/**
 * Curated onboarding order for the documentation hub. Entries are resolved
 * against the loaded collection, so an article that no longer exists is
 * skipped instead of producing a dead link.
 */
const START_HERE: ReadonlyArray<{ id: string; blurb: string }> = [
  {
    id: 'pengenalan-velto-pos',
    blurb: 'cakupan fitur, peran pengguna, dan pengaruh jenis bisnis.',
  },
  {
    id: 'registrasi-bisnis-baru',
    blurb: 'registrasi perusahaan, paket langganan, dan aktivasi akun.',
  },
  {
    id: 'akses-dan-login',
    blurb: 'login, reset kata sandi, dan pengaturan profil pribadi.',
  },
  {
    id: 'checklist-setup-awal',
    blurb: 'urutan konfigurasi sebelum kasir mulai berjualan.',
  },
  {
    id: 'terminal-pos',
    blurb: 'dari memilih produk sampai struk tercetak.',
  },
];

export function getStartHere(docs: DocEntry[]): StartHereItem[] {
  const byId = new Map(docs.map((doc) => [doc.id, doc]));
  const curated = START_HERE.flatMap(({ id, blurb }) => {
    const doc = byId.get(id);
    return doc ? [{ doc, blurb }] : [];
  });
  if (curated.length > 0) return curated;
  return docs.slice(0, 5).map((doc) => ({ doc, blurb: doc.data.description }));
}

/** Newest `updated` date in ISO form, or null when the collection is empty. */
export function latestUpdate(docs: DocEntry[]): string | null {
  let latest: string | null = null;
  for (const doc of docs) {
    if (!latest || doc.data.updated > latest) latest = doc.data.updated;
  }
  return latest;
}

export interface DocNeighbours {
  previous: DocEntry | null;
  next: DocEntry | null;
}

export function getNeighbours(docs: DocEntry[], id: string): DocNeighbours {
  const flat = docs.flatMap((doc) => [doc]);
  const index = flat.findIndex((doc) => doc.id === id);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? flat[index - 1] ?? null : null,
    next: index < flat.length - 1 ? flat[index + 1] ?? null : null,
  };
}

const MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/** Formats `2026-11-25` as `25 November 2026` without depending on runtime locale data. */
export function formatUpdated(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

/** Rough Indonesian reading time from a markdown body. */
export function readingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_`|-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
