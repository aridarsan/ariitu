# ari itu — website

Website ari itu (Internet · Tech · Useful Tools), dibangun dengan **Next.js 16** (App Router, Cache Components) dan di-hosting di **Vercel**.

## Menjalankan di laptop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # cek build produksi
```

## Dari mana isi website diambil

Semua teks, angka, video, tools, produk, FAQ dan refund diambil dari spreadsheet, satu tab per jenis data:
`teks`, `profil`, `video`, `tools`, `produk`, `layanan`, `faq`, `refund`, `daftar`.

1. **Google Sheet** — kalau environment variable `SHEET_ID` diisi. Server membaca tiap tab sebagai CSV.
2. **`data/<tab>.csv`** di repo ini — dipakai kalau `SHEET_ID` kosong, atau Google Sheet gagal dibaca.

Halaman dibuat statis dan **diperbarui otomatis tiap 5 menit**. Ubah isi Google Sheet, tunggu paling lama ±5 menit, lalu muat ulang halaman. Tidak perlu deploy ulang.

### Menyambungkan Google Sheet

1. Impor `ari-itu-data.xlsx` ke Google Drive, lalu buka sebagai Google Sheet. Nama tiap tab harus tetap sama.
2. Klik **Bagikan → Siapa saja yang memiliki link → Viewer**.
3. Salin ID dari URL: `https://docs.google.com/spreadsheets/d/`**`INI_ID_NYA`**`/edit`
4. Di Vercel: **Project → Settings → Environment Variables**, tambahkan `SHEET_ID` = ID tadi, lalu klik **Redeploy** satu kali.

### Aturan isi tab (ringkas)

| Tab | Isi |
| --- | --- |
| `teks` | Semua tulisan di website (`kunci` → `nilai`). `*kata*` jadi miring, baris baru jadi pindah baris. |
| `profil` | Angka TikTok, bio, link TikTok, teks kontak, tanggal refund. |
| `video` | Kartu video. Isi `link` dengan link video (`…/@itu.ari/video/angka`) supaya ada tombol play dan video diputar di kartu. `sampul` opsional: link gambar sampul. |
| `tools`, `produk`, `layanan`, `faq`, `refund` | Satu baris = satu item. `tampil` = `ya`/`tidak`, `urutan` = angka. |
| `daftar` | Langkah dan checklist (`grup`: `cara_beli`, `alur_kerja_sama`, `isi_brief`). |

Kalau semua baris sebuah bagian `tampil = tidak`, bagian itu disembunyikan.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), pilih repo `ariitu`, lalu klik **Deploy**. Framework (Next.js) terdeteksi otomatis.
3. Opsional, di **Settings → Environment Variables**:
   - `SHEET_ID` — ID Google Sheet (lihat di atas).
   - `NEXT_PUBLIC_GA_ID` — Measurement ID Google Analytics 4 (`G-XXXXXXXXXX`). Kosong = GA tidak dimuat.
   - `NEXT_PUBLIC_SITE_URL` — alamat website final, misalnya `https://ariitu.vercel.app` atau domain sendiri. Dipakai untuk sitemap dan link preview.
4. Domain sendiri: **Settings → Domains**.

Setiap `git push` ke branch `main` otomatis membuat deploy baru.

## Struktur

```
app/            halaman (/, /konten, /tools, /produk, /kerja-sama, /faq, /refund, /kontak)
components/     header, footer, kartu video, daftar tools, blok bersama
lib/content.ts  ambil data dari Google Sheet / CSV (server, di-cache 5 menit)
lib/format.ts   format angka, link, dll. (dipakai server & browser)
data/*.csv      salinan data cadangan
public/assets   logo dan ilustrasi
```
