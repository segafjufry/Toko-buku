# CV. Atanah Graha Baru

Website company profile untuk **CV. Atanah Graha Baru** — penerbit resmi di Indonesia untuk buku pelajaran bahasa Arab *Al Arabiyah Baina Yadai Auladina* (العربية بين يدي أولادنا).

🌐 **Tersedia dalam dua bahasa:** Indonesia (`/`) dan Arab (`/ar`)

---

## Fitur

- Halaman utama dengan katalog 12 jilid buku
- Detail setiap jilid dengan deskripsi dan topik pembelajaran
- Blog artikel (Indonesia & Arab terpisah)
- Form kontak terintegrasi WhatsApp
- Bilingual penuh — Indonesia & Arab (RTL)
- Language switcher yang context-aware (mempertahankan halaman yang setara)
- Static export — siap deploy ke Vercel, Netlify, atau hosting statis manapun

---

## Struktur Halaman

| Route | Deskripsi |
|---|---|
| `/` | Beranda Indonesia |
| `/tentang` | Tentang perusahaan |
| `/buku/[slug]` | Detail jilid buku (Indonesia) |
| `/blog` | Daftar artikel blog (Indonesia) |
| `/blog/[slug]` | Artikel blog (Indonesia) |
| `/ar` | Beranda Arab |
| `/ar/buku/[slug]` | Detail jilid buku (Arab) |
| `/ar/blog` | Daftar artikel blog (Arab) |
| `/ar/blog/[slug]` | Artikel blog (Arab) |

---

## Stack

- **Framework:** Next.js 16 (App Router, Static Export)
- **UI:** React 19
- **Konten blog:** MDX via `next-mdx-remote`
- **Styling:** CSS global (tanpa framework)
- **Bahasa:** JavaScript

---

## Memulai

### 1. Install dependensi

```bash
npm install
```

### 2. Konfigurasi environment

Salin file contoh dan isi nomor WhatsApp:

```bash
cp .env.example .env.local
```

Buka `.env.local` dan isi:

```env
NEXT_PUBLIC_WA_NUMBER=6281234567890
```

Format: kode negara + nomor tanpa `+` atau spasi. Contoh Indonesia: `62` + `081234567890` = `6281234567890`.

### 3. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

---

## Build & Deploy

### Build static

```bash
npm run build
```

Menghasilkan folder `out/` yang siap di-deploy.

### Preview lokal hasil build

```bash
npm start
```

### Deploy ke Vercel

Hubungkan repository ini ke [Vercel](https://vercel.com) dan tambahkan environment variable `NEXT_PUBLIC_WA_NUMBER` di dashboard Vercel.

---

## Menambah Konten

### Artikel blog — Indonesia

Buat file `.mdx` baru di `data/blog/`:

```md
---
title: "Judul Artikel"
date: "2025-01-01"
excerpt: "Ringkasan singkat artikel."
category: "Kategori"
cover: "/images/nama-gambar.jpg"
---

Konten artikel di sini...
```

### Artikel blog — Arab

Buat file `.mdx` baru di `data/blog-ar/` dengan format yang sama. Gunakan slug ASCII untuk nama file (contoh: `tips-belajar-arab.mdx`), bukan huruf Arab.

---

## Konfigurasi Konten Buku

Data 12 jilid buku ada di `data/books.js`. Setiap jilid berisi field dwibahasa:

```js
{
  vol: 1,
  slug: "jilid-1",
  theme: "...",        // tema (Indonesia)
  themeAr: "...",      // tema (Arab)
  description: "...",  // deskripsi (Indonesia)
  descriptionAr: "...",// deskripsi (Arab)
  topics: [...],       // topik (Indonesia)
  topicsAr: [...],     // topik (Arab)
  // ...
}
```

---

## Variabel Environment

| Variabel | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_WA_NUMBER` | Ya | Nomor WhatsApp tujuan form kontak (format internasional) |

---

## Lisensi

Hak cipta © CV. Atanah Graha Baru. Seluruh hak dilindungi.
