# ElysiaJS + Drizzle + PostgreSQL (Bun Runtime)

Proyek ini adalah template dasar REST API menggunakan Bun, ElysiaJS, Drizzle ORM, dan PostgreSQL.

## Prasyarat
- [Bun](https://bun.sh/)
- [Docker](https://www.docker.com/) (untuk menjalankan PostgreSQL secara lokal)

## Cara Memulai Proyek

### 1. Jalankan Database (PostgreSQL)
Jalankan container database PostgreSQL menggunakan Docker Compose:
```bash
docker compose up -d
```
*Catatan: Port dipetakan ke host pada `5435` agar menghindari konflik jika Anda memiliki PostgreSQL lokal yang sedang berjalan di port standar `5432`.*

### 2. Instal Dependensi
Gunakan Bun untuk menginstal semua dependensi proyek:
```bash
bun install
```

### 3. Buat dan Jalankan Migrasi Database
Gunakan Drizzle Kit untuk membuat tabel ke dalam PostgreSQL:
```bash
# Generate file SQL migrasi dari skema ts
bun db:generate

# Terapkan migrasi ke database
bun db:migrate
```

### 4. Jalankan Server Development
Jalankan server ElysiaJS dengan hot-reload:
```bash
bun dev
```
Server akan berjalan di `http://localhost:3000`.

---

## Endpoint API

### 1. Health Check
- **URL:** `/`
- **Method:** `GET`
- **Response:**
  ```json
  {
    "status": "ok",
    "message": "Elysia + Drizzle + PostgreSQL is running!"
  }
  ```

### 2. Dapatkan Semua User
- **URL:** `/users`
- **Method:** `GET`
- **Response:**
  ```json
  [
    {
      "id": "uuid-string",
      "name": "Alice",
      "email": "alice@example.com",
      "createdAt": "2026-07-01T14:31:47.046Z"
    }
  ]
  ```

### 3. Buat User Baru
- **URL:** `/users`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "name": "Alice",
    "email": "alice@example.com"
  }
  ```
- **Response:**
  ```json
  {
    "id": "uuid-string",
    "name": "Alice",
    "email": "alice@example.com",
    "createdAt": "2026-07-01T14:31:47.046Z"
  }
  ```

---

## Perintah Tambahan
Untuk membuka antarmuka grafis Drizzle (Drizzle Studio) untuk mengelola data secara visual:
```bash
bun db:studio
```
