# DOKUMEN RANCANGAN KERANGKA & METODOLOGI SISTEM
## SISTEM MANAJEMEN MATERI DAN TUGAS PERKULIAHAN (PORTAL KULIAH MAHASISWA)

**Penyusun:** Salwa Della Amalia (NIM: 240511150)  
**Program Studi:** S1 Teknik Informatika (Semester 5)  
**Mata Kuliah:** Analisis dan Desain Perangkat Lunak (ADPL)  
**Topik Tugas:** Perancangan Kerangka Sistem Portal Pengorganisasian Mata Kuliah, Pertemuan, Materi, dan Tugas Mahasiswa

---

## 1. PENDAHULUAN & LATAR BELAKANG
Sistem ini dirancang untuk membantu mahasiswa Teknik Informatika dalam mengorganisir perkuliahan secara mandiri dan terstruktur. Mahasiswa memiliki daftar mata kuliah (MK) aktif pada semester berjalan, dan di setiap mata kuliah mahasiswa memerlukan wadah dinamis untuk:
1. Menambah dan menghapus sesi **Pertemuan** (Pertemuan 1, 2, dst.).
2. Mengelola **Materi Perkuliahan** di setiap pertemuan.
3. Mengelola **Tugas Perkuliahan** di setiap pertemuan dengan pemisahan tegas antara:
   - **Tugas Individu**
   - **Tugas Kelompok**
4. Melakukan aksi CRUD (Create & Delete) secara fleksibel tanpa batasan jumlah pertemuan atau tugas.

---

## 2. METODOLOGI PENGEMBANGAN PERANGKAT LUNAK

Untuk tugas mata kuliah **Analisis dan Desain Perangkat Lunak (ADPL)** di Teknik Informatika, metodologi yang paling tepat dan standar akademik adalah:

### **Metode: SDLC Waterfall (Model Air Terjun)**
*Alasan pemilihan:*
Kebutuhan sistem sudah terdefinisi secara jelas di awal (spesifikasi entitas MK, Pertemuan, Materi, dan Tugas sudah pasti), dan dokumen ADPL berfokus pada tahapan analisis dan perancangan sebelum masuk ke tahap koding implementasi.

```mermaid
graph TD
    A["1. Analisis Kebutuhan (Requirements Analysis)"] --> B["2. Perancangan Sistem (System Design)"]
    B --> C["3. Implementasi (Coding/Prototyping)"]
    C --> D["4. Pengujian Sistem (Testing / Black Box)"]
    D --> E["5. Pemeliharaan (Maintenance)"]
```

#### Tahapan Metodologi:
1. **Analisis Kebutuhan (Requirements Analysis):**
   - Mengidentifikasi mata kuliah semester berjalan (8 mata kuliah dari SIAKAD/jadwal).
   - Menentukan relasi hierarkis: *Mata Kuliah $\rightarrow$ Pertemuan $\rightarrow$ (Materi & Tugas [Individu/Kelompok])*.
   - Menetapkan hak akses & fungsionalitas (Tambah, Lihat, Hapus).

2. **Perancangan Sistem (System & Architecture Design):**
   - **Pemodelan Fungsional:** Use Case Diagram & Skenario Use Case.
   - **Pemodelan Data:** Entity Relationship Diagram (ERD) / Class Diagram.
   - **Pemodelan Alur:** Activity Diagram untuk operasi Tambah & Hapus.
   - **Perancangan Antarmuka (UI/UX):** Wireframe / Mockup tata letak layout web.

3. **Implementasi Kerangka (Skeleton / Implementation Phase):**
   - Membangun kerangka HTML, styling CSS modern, dan struktur data objek JavaScript untuk menampung data dinamis.

4. **Pengujian (Testing Phase):**
   - Menguji apakah fitur penambahan dan penghapusan pertemuan/materi/tugas berjalan sesuai logika tanpa error.

---

## 3. ANALISIS KEBUTUHAN SISTEM (REQUIREMENTS)

### 3.1 Kebutuhan Fungsional (Functional Requirements)
| Kode | Deskripsi Kebutuhan Fungsional |
| :--- | :--- |
| **FR-00** | **Autentikasi Pengguna (Login Mahasiswa):** Mahasiswa wajib melakukan login menggunakan Nomor Induk Mahasiswa (NIM) dan Kata Sandi untuk memverifikasi hak akses sebelum diizinkan memasuki halaman dashboard perkuliahan. |
| **FR-01** | Sistem menampilkan katalog 8 Mata Kuliah semester berjalan sesuai jadwal kuliah resmi. |
| **FR-02** | Pengguna dapat memilih salah satu mata kuliah untuk melihat ruang detail perkuliahan. |
| **FR-03** | Pengguna dapat **menambah pertemuan baru** (Pertemuan 1, Pertemuan 2, dst.) lengkap dengan lampiran dokumen sesi (slide/modul/RPS) dan tautan materi opsional. |
| **FR-04** | Pengguna dapat **menghapus pertemuan** yang sudah dibuat beserta seluruh data di dalamnya. |
| **FR-05** | Di dalam suatu pertemuan, pengguna dapat **menambah dan menghapus Materi** (judul materi, deskripsi/link, dan unggah dokumen). |
| **FR-06** | Di dalam suatu pertemuan, pengguna dapat **menambah dan menghapus Tugas Individu** (judul tugas, instruksi, deadline, dan file tugas). |
| **FR-07** | Di dalam suatu pertemuan, pengguna dapat **menambah dan menghapus Tugas Kelompok** (judul tugas, anggota/instruksi, deadline, dan file tugas). |
| **FR-08** | **Manajemen Sesi & Logout Mahasiswa:** Sistem mencatat status sesi login mahasiswa dan menyediakan fitur keluar akun (logout) untuk mengamankan data perkuliahan pada perangkat bersama. |

### 3.2 Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Security & Privacy:** Halaman dashboard dan dokumen tugas mahasiswa terlindungi di balik mekanisme autentikasi akun.
- **Usability:** Antarmuka responsif, intuitif, mudah digunakan dengan fitur login instan (quick demo account) untuk kebutuhan pengujian praktikum, serta tombol aksi yang jelas (*Danger button* untuk hapus, *Primary button* untuk tambah).
- **Flexibility:** Tidak ada batasan jumlah pertemuan per mata kuliah (dinamis).
- **Data Integrity:** Menghapus pertemuan akan mengonfirmasi pengguna terlebih dahulu agar materi dan tugas tidak terhapus tanpa sengaja.

---

## 4. PERANCANGAN STRUKTUR DATA & ENTITAS

### 4.1 Hierarki Relasi Sistem
```
MAHASISWA / PENGGUNA TEROTENTIKASI (NIM, Nama, Prodi, Semester, Status Sesi)
  │
  └── MATA KULIAH (8 MK Terdaftar Sesuai Jadwal)
        │
        └── PERTEMUAN (Dinamis: 1..N)
              │
              ├── MATERI KULIAH (0..N) [Bisa Tambah / Hapus]
              │     ├── Judul Materi
              │     ├── Deskripsi / Catatan
              │     └── File Dokumen / Link Referensi
              │
              └── TUGAS KULIAH
                    │
                    ├── TUGAS INDIVIDU (0..N) [Bisa Tambah / Hapus]
                    │     ├── Judul Tugas
                    │     ├── Deskripsi Tugas
                    │     ├── Deadline
                    │     ├── Dokumen Tugas / Link
                    │     └── Status (Belum / Selesai)
                    │
                    └── TUGAS KELOMPOK (0..N) [Bisa Tambah / Hapus]
                          ├── Judul Tugas
                          ├── Deskripsi & Pembagian Anggota
                          ├── Deadline
                          ├── Dokumen Tugas / Link
                          └── Status (Belum / Selesai)
```

### 4.2 Data Awal Mata Kuliah (Berdasarkan Daftar Kelas Kuliah)
1. **Interaksi Manusia & Komputer (TI25D)** – Senin 11:30 s/d 13:00 (Mahdor D 403)
2. **Analisis dan Design PL (TI24D)** – Senin 13:00 s/d 15:30 (Mahdor D 406)
3. **Pemograman Berbasis Platform (TI24D)** – Senin 10:00 s/d 12:30 (Mahdor D 406)
4. **Tata Tulis Ilmiah (Metodologi Penelitian) (TI24D)** – Selasa 09:10 s/d 11:40 (Mahdor D 406)
5. **Manajemen Proyek Teknologi Informasi (TI24D)** – Senin 07:30 s/d 10:00 (Mahdor D 406)
6. **AIK 4 (Islam dan Ilmu Pengetahuan) (TI24D)** – Kamis 10:00 s/d 11:40 (Mahdor D 405)
7. **AI Computing Platform (24K2A)** – Rabu 18:00 s/d 22:00 (Mahdor C 303)
8. **Teknologi AR/VR (24K2B)** – Selasa 13:00 s/d 15:30 (Mahdor D 406)

---

## 5. DIAGRAM PEMODELAN ADPL

### 5.1 Use Case Diagram
```mermaid
flowchart LR
    User((Mahasiswa\nSalwa Della Amalia))

    subgraph Portal_Tugas_Perkuliahan ["Sistem Manajemen Tugas Perkuliahan"]
        UC0["Login Mahasiswa (NIM & Sandi)"]
        UC1["Melihat Daftar Mata Kuliah"]
        UC2["Memilih Mata Kuliah"]
        UC3["Menambah Pertemuan Baru"]
        UC4["Menghapus Pertemuan"]
        UC5["Menambah Materi Kuliah"]
        UC6["Menghapus Materi Kuliah"]
        UC7["Menambah Tugas Individu"]
        UC8["Menghapus Tugas Individu"]
        UC9["Menambah Tugas Kelompok"]
        UC10["Menghapus Tugas Kelompok"]
        UC11["Logout Mahasiswa"]
    end

    User --> UC0
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8
    User --> UC9
    User --> UC10
    User --> UC11
```

### 5.2 Activity Diagram: Alur Autentikasi Mahasiswa & Pengelolaan Kuliah
```mermaid
stateDiagram-v2
    [*] --> HalamanLogin : Buka Web Portal
    
    state HalamanLogin {
        [*] --> FormLogin
        FormLogin --> ValidasiKredensial : Submit NIM & Password
        ValidasiKredensial --> PesanError : Kredensial Salah
        PesanError --> FormLogin : Coba Lagi
    }
    
    ValidasiKredensial --> DashboardMK : [Kredensial Valid] Buka Sesi Mahasiswa
    
    DashboardMK --> HalamanLogin : Klik 'Keluar' (Logout)
    
    DashboardMK --> DetailMK : Pilih Mata Kuliah (Misal: Analisis & Design PL)
    
    state DetailMK {
        [*] --> TampilkanPertemuan
        TampilkanPertemuan --> FormTambahPertemuan : Klik '+ Tambah Pertemuan'
        FormTambahPertemuan --> TampilkanPertemuan : Simpan Pertemuan
        
        TampilkanPertemuan --> HapusPertemuan : Klik 'Hapus Pertemuan'
        HapusPertemuan --> TampilkanPertemuan : Konfirmasi Hapus
        
        state BukaPertemuanTertentu {
            [*] --> KelolaMateriDanTugas
            
            KelolaMateriDanTugas --> TambahMateri : Klik '+ Materi'
            TambahMateri --> KelolaMateriDanTugas : Simpan
            KelolaMateriDanTugas --> HapusMateri : Klik 'Hapus Materi'
            HapusMateri --> KelolaMateriDanTugas : Hapus
            
            KelolaMateriDanTugas --> TambahTugasIndividu : Klik '+ Tugas Individu'
            TambahTugasIndividu --> KelolaMateriDanTugas : Simpan
            KelolaMateriDanTugas --> HapusTugasIndividu : Klik 'Hapus Tugas'
            HapusTugasIndividu --> KelolaMateriDanTugas : Hapus
            
            KelolaMateriDanTugas --> TambahTugasKelompok : Klik '+ Tugas Kelompok'
            TambahTugasKelompok --> KelolaMateriDanTugas : Simpan
            KelolaMateriDanTugas --> HapusTugasKelompok : Klik 'Hapus Tugas'
            HapusTugasKelompok --> KelolaMateriDanTugas : Hapus
        }
    }
```

---

## 6. KERANGKA TATA LETAK ANTARMUKA (WIREFRAME / LAYOUT UI)

Berikut sketsa tata letak kerangka visual yang dirancang untuk web ini:

### 6.0 Layout Halaman Login Mahasiswa (Gerbang Masuk / Autentikasi)
```
+-----------------------------------------------------------------------------------+
|  [Logo Kampus]  My Academic - Sistem Pengorganisasian Tugas & Materi              |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|      +-----------------------------------+-----------------------------------+    |
|      |  PORTAL AKADEMIK MAHASISWA        |  MASUK KE AKUN MAHASISWA          |    |
|      |  Semester 5 Ganjil 2026/2027      |                                   |    |
|      |                                   |  [💡 Akun Demo: 240511150/salwa]  |    |
|      |  Platform Mandiri:                |  [⚡ Masuk Cepat (Akun Salwa)   ] |    |
|      |  * 8 Mata Kuliah Terintegrasi     |                                   |    |
|      |  * Sesi Pertemuan Dinamis (1-16)  |  NIM:                             |    |
|      |  * Tugas Individu & Kelompok      |  [ 240511150                   ]  |    |
|      |  * Penyimpanan Lokal IndexedDB    |                                   |    |
|      |                                   |  Kata Sandi:                      |    |
|      |  Profil Mahasiswa:                |  [ ********              ] [👁️]   |    |
|      |  Salwa Della Amalia               |                                   |    |
|      |  NIM: 240511150 (T. Informatika)  |  [x] Ingat sesi di browser        |    |
|      |                                   |                                   |    |
|      |                                   |  [ Masuk ke Dashboard Kuliah -> ] |    |
|      +-----------------------------------+-----------------------------------+    |
|                                                                                   |
+-----------------------------------------------------------------------------------+
```

### 6.1 Layout Halaman Utama (Dashboard dengan Sidebar Multiguna)
```
+-------------------------------------------------------------------------------------------------------+
|  [🎓 Logo]  MY ACADEMIC - PORTAL TUGAS PERKULIAHAN       [SA] Salwa Della Amalia (240511150) [Keluar] |
+-------------------------------------------------------------------------------------------------------+
|  Tahun Akademik: 2026/2027 Ganjil        Total MK: 8  |  Total Pertemuan: 2  |  Tugas Aktif: 2         |
+-------------------------------------------------------------------------------------------------------+
|  [ SIDEBAR DASHBOARD ]               |  [ AREA UTAMA DASHBOARD ]                                      |
|                                      |                                                                |
|  +--------------------------------+  |  +----------------------------------------------------------+  |
|  | [SA] Salwa Della Amalia        |  |  | HERO BANNER: Halo, Salwa Della Amalia! 👋 [🎓 2026/2027] |  |
|  | NIM: 240511150 • TI24D         |  |  | 8 Mata Kuliah Aktif | Sesi Pertemuan | Tugas Belum Selesai |  |
|  | 🟢 Status: Mahasiswa Aktif     |  |  +----------------------------------------------------------+  |
|  +--------------------------------+  |                                                                |
|                                      |  [Toolbar] [🔍 Cari Mata Kuliah / Ruangan... ]                 |
|  +--------------------------------+  |  [Filter]  [Semua Hari] [Senin] [Selasa] [Rabu] [Kamis]        |
|  | NAVIGASI PORTAL:               |  |                                                                |
|  | 📚 Semua Mata Kuliah     (8)   |  |  +----------------------------+  +---------------------------+ |
|  | 📝 Tugas Belum Selesai   (X)   |  |  | Interaksi Manusia & Komp.  |  | Analisis dan Design PL    | |
|  | ⚡ Jadwal Kuliah Hari Ini (Sen)|  |  | TI25D • FT T. Informatika  |  | TI24D • FT T. Informatika | |
|  +--------------------------------+  |  | 🕒 Senin, 11:30 - Mahdor D |  | 🕒 Senin, 13:00 - Mahdor D| |
|                                      |  | 📅 1 Pertemuan | 📝 2 Tugas|  | 📅 1 Pertemuan | 📝 1 Tugas| |
|  +--------------------------------+  |  | [ Buka Ruang Kuliah -> ]   |  | [ Buka Ruang Kuliah -> ]  | |
|  | PROGRESS TUGAS SEMESTER:       |  |  +----------------------------+  +---------------------------+ |
|  | [======= 75% =======]          |  |                                                                |
|  +--------------------------------+  |  +----------------------------+  +---------------------------+ |
|                                      |  | Pemrograman Berbasis Plat. |  | Tata Tulis Ilmiah         | |
|  +--------------------------------+  |  | ...                        |  | ...                       | |
|  | ⏳ AGENDA TUGAS TERDEKAT:      |  |  +----------------------------+  +---------------------------+ |
|  | - Resume UML (ADPL) [14 Sep]   |  |  (Katalog 8 Mata Kuliah Terintegrasi dalam Grid Responsif)     |
|  | - Tim Mockup UI (IMK) [21 Sep] |  |                                                                |
|  +--------------------------------+  |                                                                |
|  | 📅 JADWAL KULIAH CEPAT:        |  |                                                                |
|  | [Sen] [Sel] [Rab] [Kam]        |  |                                                                |
|  +--------------------------------+  |                                                                |
+--------------------------------------+----------------------------------------------------------------+
```

### 6.2 Layout Halaman Detail Mata Kuliah & Manajemen Pertemuan
```
+-----------------------------------------------------------------------------------+
|  [ <- Kembali ke Daftar MK ]  Mata Kuliah: Analisis dan Design PL (TI24D)         |
|  Jadwal: Senin 13:00 - 15:30 | Ruang: Mahdor D 406                                |
+-----------------------------------------------------------------------------------+
|  Total Pertemuan: 2                                     [ + Tambah Pertemuan ]    |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  === [ PERTEMUAN 1: Pengantar Analisis & Desain Sistem ] ===    [ Hapus Pertemuan]|
|  |                                                                               |
|  |  [SECTION MATERI]                             [ + Tambah Materi ]             |
|  |  +-------------------------------------------------------------------------+  |
|  |  | - Slide Pengantar Konsep Rekayasa Perangkat Lunak     [ Hapus Materi ]   |  |
|  |  | - Silabus & Rencana Pembelajaran Semester (RPS)       [ Hapus Materi ]   |  |
|  |  +-------------------------------------------------------------------------+  |
|  |                                                                               |
|  |  [SECTION TUGAS]                                                              |
|  |  |                                                                            |
|  |  +-- SUBSECTION: TUGAS INDIVIDU              [ + Tambah Tugas Individu ]      |
|  |  |   +-------------------------------------------------------------------+    |
|  |  |   | 1. Resume Materi Bab 1 (Format PDF) | Deadline: 28 Okt [ Hapus ]  |    |
|  |  |   +-------------------------------------------------------------------+    |
|  |  |                                                                            |
|  |  +-- SUBSECTION: TUGAS KELOMPOK              [ + Tambah Tugas Kelompok ]      |
|  |      +-------------------------------------------------------------------+    |
|  |      | 1. Pembentukan Tim & Proposal Proyek Sistem [ Hapus ]             |    |
|  |      |    Anggota: Salwa (Ketua), Tim 4 orang | Deadline: 5 Nov          |    |
|  |      +-------------------------------------------------------------------+    |
|  +-------------------------------------------------------------------------------+
|                                                                                   |
|  === [ PERTEMUAN 2: Pemodelan UML & Requirement Gathering ] === [ Hapus Pertemuan]|
|  |  (Komponen serupa: Materi, Tugas Individu, Tugas Kelompok)                    |
|  +-------------------------------------------------------------------------------+
+-----------------------------------------------------------------------------------+
```

---

## 7. KERANGKA ARSITEKTUR STRUKTUR FILE (PROJECT STRUCTURE)

Jika nantinya Salwa ingin mengonversi kerangka rancangan ini ke dalam struktur file website yang rapi dan standar:

```
WEB TUGAS PERKULIAHAN/
│
├── index.html                 # Kerangka utama tampilan (HTML)
├── css/
│   └── style.css              # Desain visual modern (CSS: Card, Flex/Grid, Modal, Dropzone)
├── js/
│   ├── data.js                # Data awal 8 Mata Kuliah
│   ├── file-storage.js        # Modul penyimpanan dokumen biner berbasis IndexedDB
│   └── app.js                 # Logika operasi Tambah/Hapus Pertemuan, Materi, & Tugas
└── assets/                    # Ikon dan logo
```

---

## 8. KESIMPULAN
Rancangan kerangka ini memenuhi seluruh spesifikasi yang diminta:
1. **Menggunakan 8 MK riil** dari portal jadwal kuliah Salwa.
2. **Struktur hierarki dinamis:** MK $\rightarrow$ Pertemuan $\rightarrow$ Materi & Tugas (Individu + Kelompok).
3. **Fleksibilitas penuh:** Fitur penambahan dan penghapusan mandiri pada level pertemuan, materi, maupun tugas.
4. **Metodologi ADPL:** Menggunakan model **SDLC Waterfall** dengan dokumentasi kebutuhan, use case, dan activity diagram yang siap dipresentasikan atau dilampirkan dalam laporan tugas kuliah.
