# LAPORAN PRAKTIKUM – TUGAS BESAR
## REST Client Sederhana dengan Pengujian Otomatis (GitHub Actions)

**Mata Kuliah:** (isi)
**Kelompok:** (isi)
**Anggota:** (nama – NIM – peran Maintainer/Developer)
**Tanggal:** 17 Desember 2026

---

## 1. Nama Project dan Repository GitHub

- **Nama Project:** Cuaca Client
- **Link Repository:** https://github.com/(username)/cuaca-client
- **Bahasa Pemrograman:** JavaScript (Node.js 20/22)
- **Open Public API:** OpenWeatherMap – Current Weather Data (`api.openweathermap.org/data/2.5/weather`)

## 2. Deskripsi Project

Cuaca Client adalah aplikasi REST Client sederhana yang mengirim HTTP GET ke Open Public API OpenWeatherMap
untuk menampilkan data cuaca suatu kota (suhu, kelembapan, kondisi cuaca, kecepatan angin).
Aplikasi terdiri dari backend Node.js (`/api/weather`) dan halaman web sederhana.

**Pembagian peran:**

| Anggota | Peran | Tanggung jawab |
|---------|-------|----------------|
| (nama) | Maintainer | Setup repo, branch protection, review & merge PR, setup GitHub Secret |
| (nama) | Developer | REST client (`weatherClient.js`), konfigurasi API Key |
| (nama) | Developer | Tampilan web & endpoint server |
| (nama) | Developer | Test case & workflow GitHub Actions |

## 3. Penjelasan Masing-masing Test Case

| ID | Nama | Tujuan | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|----|------|--------|---------|-----------------------|--------------|
| TC-01 | File exist | Memastikan semua file penting ada | Cek `fs.existsSync` untuk 6 file inti | Semua file ditemukan | Lulus |
| TC-02 | Valid syntax | Mencegah kode rusak ter-commit | Jalankan `node --check` tiap file `src/*.js` | Tidak ada syntax error | Lulus |
| TC-03 | API Key tidak boleh kosong | Mencegah request tanpa kredensial | Panggil `getApiKey` dengan env kosong, spasi, dan terisi | Kosong/spasi → error; terisi → diterima | Lulus |
| TC-04 | Valid JSON response | Memastikan format data konsisten | Mock response 200, serialisasi dan parse ulang JSON | Field kota, negara, suhu, terasa, kelembapan, kondisi, angin ada | Lulus |
| TC-05 | Response code 200 | Memastikan request sukses | Mock response 200 untuk "Jakarta" | `status === 200` | Lulus |
| TC-06 | Kota tidak ditemukan | Negative case | Mock response 404 | Error dengan `status 404` | Lulus |
| TC-07 | Validasi input | Mencegah URL tidak valid | `buildUrl("")` dan `buildUrl("Kota Bandung")` | Kosong → error; spasi ter-encode | Lulus |

**Catatan:** test memakai *mock fetch* sehingga stabil, cepat, dan tidak menghabiskan kuota API.

**Pemanfaatan AI:** (jelaskan bagian mana yang dibantu AI, mis. perancangan skenario validator dan draf test case, dan bagaimana tim memverifikasi hasilnya).

## 4. Penjelasan Workflow GitHub Actions

File: `.github/workflows/ci.yml`

| Bagian | Penjelasan |
|--------|------------|
| `on: push / pull_request` ke `main` | Workflow berjalan otomatis saat ada push dan PR ke branch `main` |
| `matrix: node 20.x, 22.x` | Menguji di dua versi Node.js |
| `actions/checkout@v4` | Mengambil kode repository |
| `actions/setup-node@v4` | Menyiapkan Node.js + cache npm |
| `npm install` | Memasang dependensi (ESLint) |
| `npm run lint` | Library linting: **ESLint** |
| `npm test` | Library testing: **node:test** (bawaan Node.js) |
| `secrets.OPENWEATHER_API_KEY` | API Key disuntikkan sebagai environment variable dari **GitHub Secret** |

**Mengapa memakai GitHub Secret?** API Key bersifat rahasia; jika ditulis di kode, siapa pun yang melihat repo bisa menyalahgunakannya.
Secret terenkripsi dan nilainya disamarkan (`***`) di log.

**Screenshot (lampirkan):**
- [ ] Halaman Settings → Secrets (nama secret, tanpa menampilkan nilai)
- [ ] Tab Actions: workflow berstatus hijau
- [ ] Detail log langkah lint dan test
- [ ] Pull Request dengan check lulus

## 5. Hasil Aplikasi

(Lampirkan screenshot aplikasi saat mencari kota, mis. Jakarta, dan saat kota tidak ditemukan.)

## 6. Kesimpulan

(Isi sendiri, contoh arah pembahasan:)
- Pengujian otomatis dengan CI mendeteksi kesalahan lebih awal sebelum kode digabung ke `main`.
- Penggunaan GitHub Secret menjaga kerahasiaan API Key.
- Mock fetch membuat test cepat dan independen dari jaringan.
- Kendala yang dihadapi tim dan solusinya: (isi)
- Saran pengembangan: tambah prakiraan 5 hari, cache response, dan integration test dengan API asli.

## Lampiran

- Link repository: (isi)
- Link presentasi kelompok: (isi)
