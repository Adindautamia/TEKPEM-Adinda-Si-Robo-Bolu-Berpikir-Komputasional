# Si Robo Bolu

Media pembelajaran berbasis web untuk **berpikir komputasional dan pemrograman dasar**, kelas VII Informatika (Fase D), SMP Negeri 3 Surakarta.
Proyek tugas UTS Teknologi Pembelajaran, Adinda Putri Utami (K3524002), Universitas Sebelas Maret.

Halaman: **Beranda, Materi, Kamus, Misi Bolu (10 level terkunci berurutan, soal pop-up), dan Skor.** Tampilan responsif untuk laptop dan ponsel.

Fitur tambahan:
- **Pop-up nama pemain** saat website dibuka (nama terakhir terisi otomatis; tombol *Ganti nama* ada di Beranda).
- **Riwayat permainan dalam format CSV** di halaman Skor: tombol *Unduh CSV*, *Salin CSV*, dan *Hapus riwayat*.
- **Bantuan Penggunaan**: tombol ikon "i" di pojok kanan atas semua halaman.
- **Musik latar On/Off** dengan suasana yang menyesuaikan halaman.
- **Tampilan ponsel**: tombol Bantuan dan Musik dipindah ke menu tiga garis (hamburger) agar header tidak sesak.

## Teknologi yang dipakai

| Alat | Fungsi |
|---|---|
| Visual Studio Code | Menulis dan mengedit kode website |
| HTML | Struktur halaman (`index.html`) |
| CSS | Desain dan tampilan responsif (`css/style.css`) |
| JavaScript | Kuis, permainan, skor, interaksi, dan musik (`js/script.js`, `js/musik.js`) |
| GitHub | Menyimpan kode dan aset |
| GitHub Pages | Mempublikasikan website secara gratis |

## Isi folder

```
si-robo-bolu/
├── index.html        <- halaman utama (struktur)
├── css/
│   └── style.css     <- warna, tata letak, responsif
├── js/
│   ├── script.js     <- navigasi, materi, kamus, misi, kuis, skor
│   ├── pemain.js     <- nama pemain, riwayat CSV, jendela bantuan
│   └── musik.js      <- musik latar dan efek suara (Web Audio API)
├── assets/
│   └── img/          <- maskot dan ikon (PNG)
└── README.md
```

## Menjalankan di komputer (Visual Studio Code)

1. Pasang Visual Studio Code, lalu pilih **File > Open Folder** dan buka folder `si-robo-bolu`.
2. Pasang ekstensi **Live Server** (Ritwick Dey) dari menu Extensions.
3. Klik kanan `index.html` lalu pilih **Open with Live Server**. Website terbuka di peramban dan otomatis dimuat ulang saat kode disimpan.
4. Mencoba tampilan ponsel: di peramban tekan F12, lalu ikon perangkat (toggle device toolbar).

Berkas juga dapat dibuka langsung dengan klik ganda `index.html`.

## Mengunggah ke GitHub

Cara paling mudah (tanpa perintah):

1. Buat akun di github.com, lalu klik **New repository**. Beri nama `si-robo-bolu`, pilih **Public**, klik **Create repository**.
2. Klik **uploading an existing file**, seret **seluruh isi folder** (`index.html`, `css`, `js`, `assets`, `README.md`) ke halaman itu, lalu klik **Commit changes**.

Atau dengan Git di terminal VS Code:

```bash
git init
git add .
git commit -m "Si Robo Bolu: versi pertama"
git branch -M main
git remote add origin https://github.com/NAMA-AKUN/si-robo-bolu.git
git push -u origin main
```

Ganti `NAMA-AKUN` dengan nama pengguna GitHub kamu.

## Memublikasikan dengan GitHub Pages

1. Di repositori, buka **Settings > Pages**.
2. Pada **Build and deployment**, **Source** pilih **Deploy from a branch**.
3. **Branch** pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1 sampai 2 menit. Alamat website muncul di halaman yang sama:
   `https://NAMA-AKUN.github.io/si-robo-bolu/`
5. Tempel alamat itu di **Lampiran C** laporan sebagai tautan prototipe.

Setiap kali kode diubah dan diunggah ulang, website ikut diperbarui otomatis.

## Mengubah isi

- **Soal dan level:** array `LV` di `js/script.js` (posisi awal, bintang, tembok, petunjuk, soal).
- **Materi dan Kamus:** variabel `MC`, `PIL`, dan `KM` di `js/script.js`.
- **Warna:** variabel di bagian atas `css/style.css` (`--yel`, `--n0`, dan seterusnya).
- **Musik:** `js/musik.js`. Suasana `tenang` untuk Beranda, Materi, Kamus, dan Skor; suasana `semangat` untuk Misi Bolu.

## Riwayat permainan (CSV)

GitHub Pages hanya menyajikan berkas statis, sehingga website tidak dapat menulis berkas di server. Karena itu riwayat disimpan di penyimpanan peramban (*localStorage*) pada perangkat yang dipakai siswa, lalu dapat diunduh sebagai `riwayat_si_robo_bolu.csv`.

Kolom CSV: `waktu, nama, poin_level_1 ... poin_level_10, skor_total, level_selesai, status`.

- Setiap soal yang dijawab benar memperbarui catatan permainan yang sedang berjalan, jadi permainan yang belum selesai juga tercatat (status *Belum selesai*).
- Riwayat milik satu peramban pada satu perangkat. Untuk mengumpulkan data satu kelas, minta tiap siswa menekan **Unduh CSV** (atau **Salin CSV**) lalu kirim berkasnya ke guru, atau pakai satu komputer bersama.
- Membuka di Excel: **Data > From Text/CSV**, pilih pemisah *comma* (koma). Di Google Sheets: **File > Import**.
- Nama yang diawali tanda `= + - @` diberi tanda petik di depannya agar tidak dibaca sebagai rumus Excel.
- Menghapus data situs di peramban ikut menghapus riwayat, jadi unduh CSV secara berkala.
- Untuk database online yang mengumpulkan semua siswa otomatis, dibutuhkan layanan tambahan (misalnya Google Sheets atau Firebase). Itu di luar cakupan versi statis ini.

## Catatan musik

Musik dibuat langsung oleh kode (tidak ada berkas audio), sehingga bebas hak cipta dan ringan. Musik **mati secara bawaan** karena peramban melarang suara otomatis dan agar tidak mengganggu kelas. Tekan tombol **Musik** untuk menyalakannya (di laptop di pojok kanan atas, di ponsel di dalam menu tiga garis). Pilihan on atau off diingat di peramban. Efek suara (langkah, benar, salah, berhasil) ikut mati saat musik dimatikan.

## Aset

Maskot dan ikon berasal dari paket aset Si Robo Bolu yang disiapkan untuk proyek ini. Huruf memakai huruf bawaan perangkat. Tidak ada pustaka atau layanan eksternal, jadi website dapat berjalan di komputer laboratorium lama dan tanpa internet setelah dibuka sekali.
