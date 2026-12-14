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

Setiap push ke `main` akan memicu deployment GitHub Pages. Berkas aplikasi (`index.html`, `sw.js`, `manifest.webmanifest`, dan ikon) harus tetap berada di root repository.

## Deploy ke hosting statis lain

Unggah seluruh berkas di root repository ke document root penyedia hosting statis. Pastikan situs dilayani melalui HTTPS agar aplikasi dapat dipasang dan service worker dapat berjalan.

## Data dan privasi

Catatan aplikasi disimpan di penyimpanan browser pada perangkat ini, bukan di server. Gunakan fitur **Cadangkan semua (JSON + foto)** secara berkala dan simpan berkas cadangan di tempat aman. Menghapus data browser dapat menghapus catatan yang belum dicadangkan.

Fitur pembaca nota otomatis bersifat opsional. Jika memakai kunci API Gemini atau Claude, masukkan melalui tab Pengaturan aplikasi, bukan ke berkas repository. Kunci disimpan di browser dan permintaan pembacaan nota dikirim ke penyedia AI yang dipilih.

## Hak cipta

Hak cipta © 2026 yo2dw1.
