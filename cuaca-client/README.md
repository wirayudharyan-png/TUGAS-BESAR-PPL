# Cuaca Client – Tugas Besar Praktikum

Aplikasi **REST Client sederhana** yang menampilkan data cuaca dari Open Public API
[OpenWeatherMap](https://openweathermap.org/current), dibuat dengan **Node.js** (tanpa framework, hanya modul bawaan).

## Anggota Kelompok

| No | Nama | NIM | Peran |
|----|------|-----|-------|
| 1 | (Ryan Syehan Adriansyah Wirayudha) | (2013030063) | Maintainer (Ketua Tim) |
| 2 | (M. Mukhtar Fuadi) | (2013030043) | Developer |
| 3 | (Mahfud Hasyim Al Husin) | (2313030112) | Developer |


## Fitur

- Cari cuaca berdasarkan nama kota (suhu, terasa seperti, kelembapan, kondisi, kecepatan angin)
- Endpoint backend `GET /api/weather?city=<nama kota>` yang meneruskan request ke OpenWeatherMap
- API Key disimpan di environment variable / GitHub Secret (tidak ditulis di kode)
- CI otomatis dengan GitHub Actions (lint + test)

## Struktur Proyek

```
cuaca-client/
├── .github/workflows/ci.yml   # workflow GitHub Actions
├── public/index.html          # tampilan web
├── src/
│   ├── config.js              # baca & validasi API Key
│   ├── weatherClient.js       # REST client (GET ke OpenWeatherMap)
│   └── server.js              # web server + endpoint /api/weather
├── tests/weather.test.js      # 7 test case
├── eslint.config.js
├── .env.example
└── package.json
```

## Cara Menjalankan

1. Daftar gratis di openweathermap.org dan ambil **API Key**.
2. Salin `.env.example` menjadi `.env`, isi `OPENWEATHER_API_KEY`.
3. Jalankan:

```bash
npm install
# Linux/macOS
export $(grep -v '^#' .env | xargs) && npm start
# Windows PowerShell
$env:OPENWEATHER_API_KEY="API_KEY_ANDA"; npm start
```

4. Buka http://localhost:3000

## Menjalankan Test & Lint

```bash
npm test      # 7 test case (tanpa internet, memakai mock fetch)
npm run lint  # ESLint
```

## Daftar Test Case

| ID | Skenario | Yang divalidasi |
|----|----------|-----------------|
| TC-01 | File exist | File penting proyek tersedia |
| TC-02 | Valid syntax | Semua file `src/*.js` lolos `node --check` |
| TC-03 | API Key tidak boleh kosong | Key kosong/spasi ditolak, key terisi diterima |
| TC-04 | Valid JSON response | Response dapat di-parse & field lengkap |
| TC-05 | Response code harus 200 | Status kota valid = 200 |
| TC-06 | Kota tidak ditemukan | Status 404 menghasilkan error yang tepat |
| TC-07 | Validasi input URL | Nama kota kosong ditolak, parameter ter-encode |

## GitHub Actions & Secret

Workflow `.github/workflows/ci.yml`:

- **Trigger:** `push` dan `pull_request` ke branch `main`
- **Library testing/linting:** `node:test` (bawaan Node.js) dan `ESLint`
- **Secret:** `OPENWEATHER_API_KEY` dibaca dari `${{ secrets.OPENWEATHER_API_KEY }}`

Cara membuat Secret: **Repository → Settings → Secrets and variables → Actions → New repository secret**
→ Name: `OPENWEATHER_API_KEY`, Secret: API Key Anda.

## Alur Kerja Tim (Maintainer & Developer)

1. Maintainer membuat repository, mengatur branch protection `main` (wajib PR + CI lulus), dan menambah Developer sebagai collaborator.
2. Developer membuat branch fitur (`feature/nama-fitur`), commit, lalu buka Pull Request.
3. CI berjalan otomatis; Maintainer me-review dan merge jika semua check hijau.
