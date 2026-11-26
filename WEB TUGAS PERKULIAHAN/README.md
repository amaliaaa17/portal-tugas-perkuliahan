# Portal Tugas Perkuliahan — Integrasi Supabase

## Yang sudah diintegrasikan
- Login dan logout memakai Supabase Auth (email + password).
- Data mata kuliah, pertemuan, materi, tugas individu/kelompok, status pengumpulan, dan metadata file disimpan pada tabel `public.portal_data`.
- File unggahan disimpan pada bucket privat `portal-documents`.
- RLS mengikat akses tabel dan file ke UID pengguna yang sedang login.
- Katalog 8 mata kuliah tetap ada, tetapi data contoh pertemuan/tugas tidak lagi otomatis dimasukkan.
- Desain dan fitur antarmuka utama dipertahankan.

## Konfigurasi wajib sebelum deploy
Buka `js/supabase-config.js`, lalu isi:
- `url`: Project URL dari Supabase > Project Settings > API.
- `publishableKey`: Publishable key dari Supabase > Project Settings > API Keys.

Jangan pernah memasukkan Secret Key atau `service_role` key ke file frontend.

## Persiapan Supabase
Project perlu memiliki:
1. Tabel `public.portal_data` dengan kolom `user_id UUID` (primary key, foreign key ke `auth.users.id`), `courses JSONB`, dan `updated_at TIMESTAMPTZ`.
2. RLS aktif dengan policy SELECT, INSERT, UPDATE yang membatasi `auth.uid() = user_id`.
3. Storage bucket privat `portal-documents`.
4. Storage policies SELECT, INSERT, UPDATE, DELETE yang membatasi bucket tersebut dan folder pertama path file sama dengan `auth.uid()::text`.

SQL untuk tabel dan bucket tersebut sudah dijalankan pada sesi setup project ini.

## Login
Masukkan email pengguna Supabase dan password yang terdaftar pada Authentication > Users. Jika belum tahu password, gunakan tautan "Lupa Kata Sandi?" pada halaman login setelah mengisi email. Pastikan URL redirect aplikasi Vercel sudah diizinkan di Supabase Authentication > URL Configuration.

## Deploy ke Vercel
Upload/push folder project ini ke repository GitHub yang terhubung ke Vercel, lalu deploy ulang. Karena konfigurasi Supabase berada di `js/supabase-config.js`, pastikan file tersebut ikut ter-commit.

## Catatan data awal
Akun yang belum memiliki row di `portal_data` akan mendapat katalog mata kuliah tanpa pertemuan atau tugas contoh. Data LocalStorage lama tidak otomatis disalin ke cloud agar data demo tidak ikut masuk. Jika ada data pribadi lama yang ingin dipertahankan, ekspor/catat terlebih dahulu dan masukkan kembali setelah login.

## Pengujian setelah deploy
1. Login dengan email dan password Supabase.
2. Tambahkan satu pertemuan dan satu tugas uji.
3. Refresh halaman; pastikan data masih ada.
4. Buka Supabase > Table Editor > `portal_data`; pastikan row pengguna berisi data.
5. Upload file uji, refresh, lalu unduh kembali.
6. Logout dan login ulang untuk memastikan data tetap tersedia.
