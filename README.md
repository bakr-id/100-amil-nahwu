# Deploy ke GitHub Pages (tanpa ZIP)
Ada 8 file, tanpa folder dan tanpa ZIP: `index.html`, `sw.js`, `manifest.json`, dan 4 ikon PNG (ikon-v2-*.png). Manifest dan sw.js wajib berupa file asli agar Android (Samsung/Chrome) bisa memasang aplikasi dan agar bisa offline. Seret SEMUA file sekaligus.
1. Di github.com, buat repository baru (Public), mis. `peta-100-amil`.
2. Klik **Add file → Upload files**, seret ketujuh file langsung ke halaman itu, lalu **Commit changes**.
3. Buka **Settings → Pages**. Di Source pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Alamatnya: `https://NAMAANDA.github.io/peta-100-amil/`
5. Buka alamat itu di HP, lalu instal lewat pop-up.

## Update
Ubah `index.html`, naikkan `VERSION` di `sw.js` (mis. 1.0.1), lalu unggah semua file yang berubah lagi (pilih Replace). Update terpasang saat aplikasi dibuka ulang.

Catatan: `netlify.toml` dan `_redirects` tidak dipakai di GitHub Pages (header tidak bisa diatur), jadi tidak disertakan. `updateViaCache:'none'` di index.html menjaga sw.js tetap terbaru.

## Ganti ikon / ikon belum berubah
- Unggah SEMUA 8 file: index.html, sw.js, manifest.json, ikon-v2-192.png, ikon-v2-512.png, ikon-v2-maskable-512.png, ikon-v2-apple-180.png.
- Hapus file ikon lama di repositori (icon-192.png, icon-512.png, maskable-512.png, apple-touch-icon.png) agar tidak membingungkan.
- Hapus aplikasi lama dari layar utama, buka alamat web 2 kali, lalu instal ulang. Ikon aplikasi yang sudah terpasang tidak berganti otomatis.
