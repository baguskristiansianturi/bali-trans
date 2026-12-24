# GitHub Pages Admin Workspace — Legacy Preview

Status dokumen: diperbarui 24 Desember 2026.  
Repository: `baguskristiansianturi/bali-trans`  
Path: `/admin/`

## Status dan fungsi

Admin pada GitHub Pages adalah **preview statis/legacy**, bukan CMS operasional. Mode statis menggunakan localStorage di browser. Data tidak tersinkron antarperangkat, tidak tersimpan ke database server, tidak memiliki autentikasi admin yang aman, dan tidak memublikasikan perubahan ke halaman publik.

Jangan masukkan data pelanggan, password, token, transaksi, atau draft rahasia. `noindex,nofollow` bukan pengamanan akses.

## Jalur backend yang sedang dibangun

Ketika folder admin disajikan oleh Go backend:
- Go menyajikan `/admin/config.js` dengan API mode aktif.
- `admin/api-admin.js` menangani login, session check, logout, daftar paket, create/update/archive, dan export melalui `/api/v1`.
- `admin/admin.js` keluar lebih awal ketika API mode aktif sehingga localStorage tidak digunakan.
- Dashboard dan API disajikan dari origin yang sama untuk menghindari masalah third-party cookies.
- GitHub Pages memakai `admin/config.js` statis dengan API mode nonaktif.

Adapter dan pemisahan mode telah masuk repository, tetapi alur dashboard masih harus diuji menyeluruh di browser terhadap PostgreSQL. HTML masih memiliki teks warisan yang menyebut localStorage; rapikan sebagai bagian P2 checklist. Jangan menyebut dashboard API siap operasional sampai pengujian browser dan server nyata lulus.

## Data Bedugul

- Seed backend berada di `backend/seeds/bedugul.json`.
- Status awal: draft.
- Seed idempotent berdasarkan slug dan tidak menimpa record yang sudah ada.
- Harga Rp700.000 per mobil dan Rp490.000 per orang merupakan fixture yang perlu dikonfirmasi sebelum dipakai secara komersial.
- Jangan publish seed otomatis.

## Batasan hosting

GitHub Pages hanya menyajikan file statis. Ia tidak menjalankan Go API atau PostgreSQL. Go backend dan database produksi menunggu Hostinger VPS yang belum tersedia. Tidak ada resource berbayar yang boleh dibuat tanpa persetujuan.

## Riwayat preview

Admin statis pernah diuji pada Chromium: alur seed/edit/save/refresh/reopen/export dan lebar 360/390/430px lulus pada run `51559890771`; Pages deploy run `51559890783` success. Bukti tersebut hanya untuk preview/localStorage, bukan untuk API mode atau database permanen.
