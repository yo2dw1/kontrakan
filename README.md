# Biaya Kontrakan

Aplikasi web untuk mencatat material, upah tukang, dan nota pembangunan rumah kontrakan. Aplikasi berjalan langsung di browser sebagai situs statis; tidak perlu proses build atau server backend.

## Menjalankan secara lokal

Jalankan server HTTP dari folder proyek:

```bash
python3 -m http.server 8000
```

Buka <http://localhost:8000>. Gunakan HTTP/HTTPS, bukan membuka `index.html` langsung, agar service worker dan fitur offline dapat bekerja.

## Deploy ke GitHub Pages

1. Buka **Settings → Pages** pada repository.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
4. Setelah deployment selesai, buka <https://yo2dw1.github.io/kontrakan/>.

Setiap push ke `main` akan memicu deployment GitHub Pages. Berkas aplikasi (`index.html`, `sw.js`, `manifest.webmanifest`, `rumah.jpg`, dan ikon) harus tetap berada di root repository.

## Pasang aplikasi di layar utama

Setelah aplikasi di-deploy, buka alamat HTTPS-nya pada perangkat yang ingin digunakan. Aplikasi dapat ditambahkan sebagai ikon/shortcut dan dibuka langsung dari layar utama.

### iPhone atau iPad

1. Buka alamat aplikasi di **Safari**.
2. Ketuk tombol **Bagikan**.
3. Pilih **Tambahkan ke Layar Utama**.
4. Ubah nama ikon jika perlu, lalu ketuk **Tambah**. Jika pilihan **Buka sebagai App Web** tersedia, aktifkan agar aplikasi terbuka seperti aplikasi mandiri.

### Ponsel atau tablet Android

1. Buka alamat aplikasi di **Chrome**.
2. Ketuk menu **⋮**, lalu pilih **Instal aplikasi** atau **Tambahkan ke layar utama** (nama menu dapat berbeda menurut perangkat).
3. Konfirmasi dengan mengetuk **Instal** atau **Tambahkan**.

Setelah terpasang, ketuk ikon **Kontrakan** di layar utama untuk membuka aplikasi. Catatan tetap tersimpan pada browser/perangkat tempat data dibuat.

## Deploy ke hosting statis lain

Unggah seluruh berkas di root repository ke document root penyedia hosting statis. Pastikan situs dilayani melalui HTTPS agar aplikasi dapat dipasang dan service worker dapat berjalan.

## Mengatur dan menggunakan pembaca nota otomatis

Pembaca nota otomatis memerlukan kunci API dari salah satu penyedia AI berikut:

- **Google Gemini:** buat kunci API di [Google AI Studio](https://aistudio.google.com/app/apikey).
- **Anthropic Claude:** buat kunci API di [Anthropic Console](https://console.anthropic.com/settings/keys).

Setelah memiliki kunci:

1. Buka aplikasi melalui alamat HTTPS, lalu masuk ke tab **Pengaturan**.
2. Pada bagian **Pembaca nota (AI)**, pilih **Google Gemini** atau **Anthropic Claude**.
3. Tempel kunci ke kolom penyedia yang dipilih. Biarkan nama model bawaan, kecuali penyedia sudah tidak mendukung model itu.
4. Tekan **Simpan & tes koneksi**. Pastikan muncul pesan **Terhubung** sebelum melanjutkan.
5. Buka tab **Nota**, pilih atau foto nota (gambar atau PDF), lalu tunggu hasil bacaan AI.
6. Periksa dan koreksi tanggal, toko, total, serta setiap barang. Tekan **Simpan** setelah hasilnya benar.

Jika koneksi gagal, pastikan kunci benar dan penyedia mengizinkan penggunaan API serta memiliki kuota. Bila muncul pesan model tidak tersedia, ubah nama model pada **Pengaturan**. Alternatifnya, bagian **Cara gratis tanpa kunci API** di tab **Nota** menjelaskan cara meminta AI melalui aplikasi chat dan menempelkan hasilnya.

## Data dan privasi

Catatan aplikasi disimpan di penyimpanan browser pada perangkat ini, bukan di server. Gunakan fitur **Cadangkan semua (JSON + foto)** secara berkala dan simpan berkas cadangan di tempat aman. Menghapus data browser dapat menghapus catatan yang belum dicadangkan.

Fitur pembaca nota otomatis bersifat opsional. Kunci API disimpan di browser pada perangkat ini dan tidak boleh dimasukkan ke berkas repository. Foto nota dan permintaan pembacaan dikirim langsung ke penyedia AI yang dipilih; penggunaan dapat tunduk pada biaya dan batas kuota penyedia. Gunakan kunci khusus aplikasi ini dan lindungi perangkat/browser yang menyimpannya.

## Hak cipta

Hak cipta © 2026 yo2dw1.

## Gambar rumah

`rumah.jpg` adalah gambar bawaan untuk banner di tab Rekap dan sampul PDF. Gambar bisa diganti dari aplikasi di **Pengaturan → Gambar rumah** (disimpan di perangkat), atau ganti berkas `rumah.jpg` di repository ini (disarankan lebar sekitar 1000 px, JPEG baseline, di bawah 150 KB).
