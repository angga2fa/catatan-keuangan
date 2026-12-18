# Panduan Hosting AnggaFinance di Vercel & Cloudflare Pages

## Paket File Siap Pakai
- `anggafinance-dist-siap-upload.zip` — Hasil build statis siap upload langsung (berisi `index.html`, `assets/`, `_redirects`, `_headers`, dan `vercel.json` mode statis tanpa perlu `npm run build`).
- `anggafinance-source.zip` — Kode sumber lengkap (`src/`, `package.json`, `vercel.json` mode Vite, `public/_redirects`, `public/_headers`, `firebase-applet-config.json`) untuk deploy via GitHub/CLI.

---

## 1. Deploy ke Vercel
### Cara A — Langsung Pakai `anggafinance-dist-siap-upload.zip` (Tanpa Build)
1. Ekstrak `anggafinance-dist-siap-upload.zip` ke satu folder.
2. Upload folder tersebut ke **Vercel** (lewat Git/upload folder atau jalankan `npx vercel --prod` dari dalam folder hasil ekstrak).
3. File `vercel.json` di dalam ZIP sudah diatur `framework: null`, `buildCommand: null`, dan `outputDirectory: "."`, sehingga Vercel langsung menyajikan aplikasi statis tanpa mencari `package.json`.

### Cara B — Via GitHub dengan `anggafinance-source.zip`
1. Ekstrak `anggafinance-source.zip` dan push ke repository GitHub Anda.
2. Import repository di **Vercel Dashboard** — Vercel otomatis menjalankan `npm run build` dan menerbitkan folder `dist`.

---

## 2. Deploy ke Cloudflare Pages
### Cara A — Direct Upload (Paling Cepat)
1. Buka **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Unggah langsung file `anggafinance-dist-siap-upload.zip` (atau folder hasil ekstraknya).

### Cara B — Connect to Git (`anggafinance-source.zip`)
1. Push isi `anggafinance-source.zip` ke GitHub.
2. Di Cloudflare Pages, pilih **Connect to Git**:
   - Build command: `npm run build`
   - Build output directory: `dist`

---

## 3. Wajib: Pengaturan Firebase (`catatan-angga`)
Agar tombol **Masuk / Daftar dengan Google** dan penyimpanan data berfungsi di domain baru Anda:
1. Buka **Firebase Console** → project `catatan-angga`.
2. Di **Authentication** → **Sign-in method**, pastikan provider **Google** sudah diaktifkan (*Enable*).
3. Di **Authentication** → **Settings** → **Authorized domains**, klik **Add domain** dan masukkan domain Vercel / Cloudflare Pages Anda (mis. `nama-proyek.vercel.app` atau `nama-proyek.pages.dev`).
4. Di **Firestore Database**, pastikan database `(default)` sudah dibuat, lalu salin isi `firestore.rules` ke tab **Rules** dan klik **Publish**.
