# PANDUAN PENGGUNAAN APLIKASI WEB TUGAS PERKULIAHAN
## Mahasiswa: Salwa Della Amalia - NIM: 240511150 (S1 Teknik Informatika - Semester 5)
### Mata Kuliah: Analisis dan Desain Perangkat Lunak (ADPL)

---

## 📌 Sekilas Aplikasi
Aplikasi ini merupakan implementasi sistem web interaktif untuk manajemen perkuliahan, dirancang khusus dengan tema akademik modern yang memuat **8 Mata Kuliah semester berjalan** sesuai jadwal perkuliahan:
1. **Interaksi Manusia & Komputer (TI25D)**
2. **Analisis dan Design PL (TI24D)**
3. **Pemograman Berbasis Platform (TI24D)**
4. **Tata Tulis Ilmiah / Metodologi Penelitian (TI24D)**
5. **Manajemen Proyek Teknologi Informasi (TI24D)**
6. **AIK 4 / Islam dan Ilmu Pengetahuan (TI24D)**
7. **AI Computing Platform (24K2A)**
8. **Teknologi AR/VR (24K2B)**

---

## 🚀 Cara Menjalankan Aplikasi Web

Ada 2 cara sangat mudah untuk membuka web ini di laptop/komputer:

### Cara 1: Langsung Buka File di Browser (Paling Praktis)
1. Buka folder kerja:  
   `D:\SEMESTER 5\ANALISIS DESIGN PL\INDIVIDU\WEB TUGAS PERKULIAHAN`
2. **Klik dua kali (double click)** pada file [`index.html`](index.html).
3. Web akan langsung terbuka dan berjalan mulus di browser (Google Chrome, Microsoft Edge, atau Firefox).

### Cara 2: Melalui Local Server (Port 8080)
Jika server Python sedang aktif di background:
1. Buka browser kesayangan Anda.
2. Akses alamat: **`http://localhost:8080/`**

---

## 🎯 Fitur-Fitur Utama yang Telah Diimplementasikan

0. **Gerbang Masuk & Halaman Login Mahasiswa (Autentikasi):**
   - **Tampilan Portal Akademik Modern:** Sebelum memasuki dashboard, mahasiswa disambut dengan kartu login elegan berdesain portal kampus (*academic theme*) lengkap dengan identitas semester dan ringkasan fitur.
   - **Kredensial Akun Mahasiswa:**
     - **NIM:** `240511150`
     - **Kata Sandi:** `salwa123`
   - **Fitur Masuk Instan (1-Klik):** Tersedia tombol `⚡ Masuk Cepat (Akun Salwa)` yang otomatis mengisi data dan langsung membuka dashboard tanpa repot mengetik.
   - **Lihat / Sembunyikan Sandi:** Tombol icon mata (`👁️`) untuk memeriksa kata sandi yang diinput.
   - **Opsi "Ingat Sesi Saya":** Menyimpan sesi secara aman di browser sehingga saat halaman di-refresh, pengguna tidak perlu login ulang.
   - **Tombol Keluar (Logout):** Terletak pada badge profil di pojok kanan atas untuk mengakhiri sesi dan kembali ke halaman login.

1. **Dashboard Modern dengan Sidebar Multiguna (Tidak Polos):**
   - **Tata Letak 2 Kolom Responsif:** Dashboard kini dilengkapi panel sidebar di sisi kiri yang menyatu serasi dengan area katalog mata kuliah.
   - **Mini Card Profil Mahasiswa:** Menampilkan inisial avatar (SA), nama lengkap (Salwa Della Amalia), NIM, status mahasiswa aktif, dan kelas (TI24D).
   - **Menu Navigasi & Filter Cepat Portal:**
     - `Semua Mata Kuliah`: Menampilkan seluruh 8 mata kuliah.
     - `Tugas Belum Selesai`: Memfilter dan hanya menampilkan mata kuliah yang memiliki tugas aktif tertunda.
     - `Jadwal Kuliah Hari Ini`: Otomatis menyortir mata kuliah sesuai jadwal hari berjalan.
   - **Progress Pengerjaan Tugas Semester:** Indikator visual progres persentase tugas individu & kelompok yang telah diselesaikan.
   - **Widget Agenda Tugas Terdekat Pintar (Smart Upcoming Tasks Widget):**
     - **Analisis Waktu Relatif:** Membandingkan deadline tugas dengan tanggal berjalan secara real-time.
     - **Deteksi Otomatis Tugas Lewat Tenggat:** Jika tugas melewati batas waktu (deadline < hari ini), sistem menandai kartu dengan status tegas `⚠️ Lewat Tenggat` serta peringatan `Harusnya sudah dikumpulkan! (X hari lalu)`.
     - **Indikator Mendekati Deadline:** Tugas dengan batas waktu hari ini diberi label `🚨 Tenggat Hari Ini!`, sedangkan H-1 s/d H-3 diberi label `⏳ Mendekati Deadline`.
     - **Filter Tab 4 Kategori:** Tab interaktif `Semua`, `⏳ Mendekati`, `⚠️ Lewat Tenggat`, dan `✓ Dikumpulkan`.
     - **Aksi Cepat Pengumpulan:** Tombol `[✓ Kumpulkan]` langsung di kartu untuk menandai tugas telah diserahkan tanpa harus masuk ke ruang kelas, tombol `[📤 Form]` untuk membuka formulir pengumpulan tugas lengkap, serta tombol pembatalan pengumpulan.
   - **Pusat Pemberitahuan Tugas (Notification Center Bell 🔔):** Terletak pada navigasi atas di samping profil akun, dilengkapi *badge counter* merah beranimasi pulsa yang menghitung total tugas lewat tenggat dan mendekati deadline, serta dropdown panel notifikasi interaktif.
   - **Banner Peringatan Tenggat Dashboard (Deadline Alert Banner):** Banner interaktif cerdas di bagian atas katalog kelas yang otomatis muncul jika terdapat tugas yang mendekati batas waktu atau telah lewat tenggat.
   - **Widget Jadwal Kuliah Cepat Mingguan:** Tab harian (Senin - Kamis) yang menampilkan ringkasan jam dan ruang kuliah.
   - **Hero Banner Sambutan:** Kartu sambutan berdesain maroon-gradient elegan dengan statistik total MK, pertemuan, dan tugas aktif.
   - **Toolbar Pencarian & Filter Hari:** Pencarian real-time (nama MK, kode kelas, atau ruangan) serta tombol filter hari (Semua, Senin, Selasa, Rabu, Kamis).

2. **Manajemen Pertemuan (Pertemuan 1, 2, dst.):**
   - **Tambah Pertemuan Baru:** Tombol `+ Tambah Pertemuan Baru` memunculkan modal dialog untuk memasukkan nomor pertemuan, judul topik, tanggal kuliah, serta **opsi langsung melampirkan dokumen sesi (Slide PPT, Modul PDF, Silabus) dan link materi**. Dokumen yang dilampirkan otomatis tersimpan di IndexedDB dan dapat diunduh langsung dari badge pertemuan maupun daftar materi.
   - **Hapus Pertemuan:** Tombol `Hapus Pertemuan` dengan konfirmasi keamanan untuk menghapus pertemuan beserta materi dan tugas di dalamnya.

3. **Manajemen Materi Perkuliahan:**
   - **Tambah Materi:** Tombol `+ Materi` untuk menambahkan judul bahan ajar, catatan ringkas, dan tautan dokumen/drive opsional.
   - **Hapus Materi:** Tombol icon tempat sampah `🗑️` pada tiap item materi.

4. **Manajemen Tugas Perkuliahan (Terpisah):**
   - **Tugas Individu:** 
     - Tombol `+ Tugas Individu` untuk menambah judul tugas, instruksi, dan tanggal batas pengumpulan (deadline).
     - Checkbox untuk menandai tugas sudah selesai / belum selesai (lengkap dengan efek coret dan status *badge*).
     - Tombol hapus tugas individu.
   - **Tugas Kelompok:**
     - Tombol `+ Tugas Kelompok` untuk menambahkan judul tugas, keterangan tim / pembagian kelompok, dan tanggal deadline.
     - Checkbox status pengerjaan (selesai / belum selesai).
     - Tombol hapus tugas kelompok.

5. **Penyimpanan Dokumen & Data Otomatis (Supabase Database & Storage):**
   - **File Dokumen Tugas & Materi:** Menggunakan **Supabase Storage** pada bucket privat `portal-documents` sehingga file PDF, Word, PPT, Excel, dan ZIP tersimpan di cloud dan dapat diakses kembali setelah login.
   - **Data Pertemuan & Tugas:** Tersimpan otomatis pada tabel **public.portal_data** di Supabase setelah pengguna login.
   - Dilengkapi tombol **"Unduh File"** untuk mengunduh kembali dokumen yang telah diunggah.
   - Terdapat tombol **"Reset Data Demo"** di bagian footer jika ingin mengembalikan data awal.

7. **Nuansa Warna Merah Dinamis & Interaktivitas Tingkat Lanjut:**
   - **4 Pilihan Nuansa Merah Menarik (Theme Nuance Switcher):**
     Pengguna dapat mengganti nuansa warna merah portal kapan saja melalui tombol dropdown `🎨 Nuansa Warna` di sub-header:
     1. 💎 **Ruby Royale (Bawaan/Default):** Gradasi Crimson Ruby modern, cerah, bercahaya, dan memancarkan energi positif.
     2. 🍷 **Velvet Burgundy:** Nuansa merah anggur klasik (*royal wine*) yang berwibawa, elegan, dan menenangkan.
     3. 🌅 **Sunset Coral:** Perpaduan gradasi merah koral hangat yang dinamis, segar, dan bersahabat.
     4. 🌌 **Midnight Cherry:** Nuansa *dark cherry* obsidian berteknologi tinggi dengan aksen scarlet neon.
     *(Pilihan nuansa otomatis tersimpan di LocalStorage browser).*
   - **Fitur Sematkan Mata Kuliah Prioritas (⭐ Pin / Favoritkan MK):**
     Setiap kartu mata kuliah memiliki tombol bintang `⭐` di pojok kanan atas. Mengklik bintang akan menyematkan mata kuliah ke urutan paling atas dengan pita emas `⭐ Disematkan`.
   - **Progres Pengerjaan Tugas per Mata Kuliah:**
     Setiap kartu kini dilengkapi bilah progres mini yang menghitung rasio tugas selesai vs total tugas pada mata kuliah tersebut.
   - **Widget Timer Sesi Belajar (Pomodoro Focus Timer):**
     Tersedia di sidebar dengan durasi **25 Menit Fokus** dan **5 Menit Istirahat**, dilengkapi diagram lingkaran progres SVG interaktif dan pengingat selesai.
   - **Widget Catatan Cepat Kuliah (Quick Scratchpad):**
     Papan catatan praktis di sidebar dengan fitur *auto-save* instan untuk mencatat instruksi dosen, link zoom, atau catatan kilat.
   - **Sistem Efek Suara Interaktif (Web Audio API):**
     Umpan balik audio lembut saat mengklik tombol, beralih tab, dan menyelesaikan tugas. Dapat dibisukan/diaktifkan melalui tombol `🔊 / 🔇` di sub-header.
   - **Pesta Konfeti Perayaan (Celebratory Confetti):**
     Animasi hamburan konfeti berkilau di layar setiap kali tugas berhasil dikumpulkan atau saat sesi fokus belajar selesai.
   - **Hero Banner Interaktif:**
     Dilengkapi sapaan waktu dinamis (*Selamat Pagi/Siang/Sore/Malam Salwa*), partikel orbs bercahaya melayang, serta chip statistik yang dapat diklik langsung untuk memfilter tugas atau menggulir ke daftar kelas.

---

## 📁 Struktur Berkas Proyek

```
WEB TUGAS PERKULIAHAN/
├── index.html                           # Struktur halaman utama antarmuka web
├── css/
│   └── style.css                        # Styling modern bertema akademik (Plus Jakarta Sans)
├── js/
│   ├── data.js                          # Data awal 8 MK & integrasi LocalStorage
│   ├── file-storage.js                  # Modul penyimpanan dokumen biner (IndexedDB)
│   └── app.js                           # Logika CRUD dinamis & event handler
├── KERANGKA_DAN_METODE_PENGEMBANGAN.md  # Dokumen analisis sistem & metodologi SDLC Waterfall
└── PANDUAN_PENGGUNAAN.md                # Panduan petunjuk menjalankan web ini
```
\n\n## Catatan Integrasi Supabase\n\nLogin aplikasi kini menggunakan email dan kata sandi Supabase Auth. Data utama dan file disimpan pada Supabase, sedangkan preferensi tampilan seperti tema dan suara masih disimpan secara lokal di browser. Isi `js/supabase-config.js` dengan Project URL dan Publishable Key sebelum deploy ulang. Jangan gunakan Secret Key di frontend.\n