# Deploy ke GitHub Pages (tanpa ZIP)
Hanya 2 file: `index.html` dan `sw.js` (sw.js wajib terpisah, aturan browser untuk fitur offline).
1. Di github.com, buat repository baru (Public), mis. `peta-100-amil`.
2. Klik **Add file → Upload files**, seret `index.html` dan `sw.js` langsung ke halaman itu, lalu **Commit changes**.
3. Buka **Settings → Pages**. Di Source pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Alamatnya: `https://NAMAANDA.github.io/peta-100-amil/`
5. Buka alamat itu di HP, lalu instal lewat pop-up.

## Update
Ubah `index.html`, naikkan `VERSION` di `sw.js` (mis. 1.0.1), lalu unggah keduanya lagi (pilih Replace). Update terpasang saat aplikasi dibuka ulang.

Catatan: `netlify.toml` dan `_redirects` tidak dipakai di GitHub Pages (header tidak bisa diatur), jadi tidak disertakan. `updateViaCache:'none'` di index.html menjaga sw.js tetap terbaru.
