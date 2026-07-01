# Rencana Implementasi Proyek: ElysiaJS + Drizzle + PostgreSQL

## Tujuan
Membuat layanan backend web baru menggunakan Bun sebagai runtime, ElysiaJS sebagai framework web, Drizzle ORM untuk interaksi database, dan PostgreSQL sebagai database.

## Tahapan Tingkat Atas (High-Level)

### 1. Inisialisasi Proyek
- Inisialisasi proyek Bun baru di direktori ini.
- Siapkan struktur proyek dasar dan file konfigurasi yang diperlukan (seperti `tsconfig.json`).

### 2. Instalasi Dependensi
- Instal ElysiaJS beserta dependensi intinya.
- Instal Drizzle ORM dan driver PostgreSQL yang sesuai (misalnya, `postgres.js` atau `pg`).
- Instal `drizzle-kit` sebagai dependensi pengembangan (development dependency) untuk mengelola migrasi database.

### 3. Konfigurasi Database
- Siapkan file `.env` untuk menyimpan string koneksi database PostgreSQL secara aman.
- Buat modul konfigurasi database yang menginisialisasi koneksi PostgreSQL dan instance Drizzle ORM.

### 4. Definisi Skema dan Migrasi
- Definisikan skema database awal menggunakan sintaks deklarasi skema milik Drizzle.
- Konfigurasikan `drizzle.config.ts` agar `drizzle-kit` mengetahui letak skema dan cara terhubung ke database.
- Tambahkan script di `package.json` untuk membuat (generate), membaca (introspect), dan mengaplikasikan migrasi database.

### 5. Pengembangan API
- Inisialisasi aplikasi Elysia.
- Buat rute (routes) dasar untuk mendemonstrasikan fungsionalitas (misalnya, endpoint *health check* dan endpoint CRUD sederhana yang berinteraksi dengan database).
- Hubungkan instance database Drizzle agar dapat diakses di dalam *route handler* Elysia.

### 6. Finalisasi & Pengujian
- Pastikan server pengembangan berjalan dengan benar menggunakan Bun.
- Verifikasi bahwa migrasi database berhasil diaplikasikan ke instance PostgreSQL.
- Uji endpoint API untuk mengonfirmasi komunikasi menyeluruh (end-to-end) dari server Elysia melalui Drizzle ke database PostgreSQL.
