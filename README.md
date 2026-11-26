# Kantinku — Backend REST API

## Deskripsi Aplikasi
Kantinku adalah aplikasi backend REST API untuk membantu pengelolaan data kantin, meliputi produk, menu, pesanan, dan pengguna.

Aplikasi ini dibuat menggunakan NestJS, TypeScript, dan PostgreSQL.

## Tujuan
- Mempelajari pembuatan REST API menggunakan NestJS.
- Mengelola data kantin menggunakan database.
- Menerapkan operasi CRUD (Create, Read, Update, Delete).
- Menguji API menggunakan Swagger.

## Fitur Aplikasi
1. **Products:** Mengelola data produk, harga, deskripsi, dan stok.
2. **Menus:** Mengelola data menu kantin.
3. **Orders:** Mengelola data pesanan dan status pesanan.
4. **Users:** Mengelola data pengguna.

## Teknologi
- Node.js
- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Swagger

## Cara Menjalankan Project

### 1. Clone repository
```bash
git clone https://github.com/callmenilam/Project-Kantinku.git
```

### 2. Masuk ke folder project
```bash
cd Project-Kantinku
```

### 3. Install dependencies
```bash
npm install
```

### 4. Konfigurasi database
Buat file `.env` dan sesuaikan konfigurasi koneksi PostgreSQL dengan pengaturan project.

### 5. Jalankan aplikasi
```bash
npm run start:dev
```

Aplikasi berjalan di:
`http://localhost:3000`

## Dokumentasi Swagger

Buka alamat berikut setelah aplikasi berjalan:

`http://localhost:3000/api`

## Daftar Endpoint API

### Products

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/products` | Melihat semua produk |
| GET | `/products/:id` | Melihat detail produk |
| POST | `/products` | Menambahkan produk |
| PUT | `/products/:id` | Mengubah produk |
| DELETE | `/products/:id` | Menghapus produk |

### Menus

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/menus` | Melihat semua menu |
| GET | `/menus/:id` | Melihat detail menu |
| POST | `/menus` | Menambahkan menu |
| PUT | `/menus/:id` | Mengubah menu |
| DELETE | `/menus/:id` | Menghapus menu |

### Orders

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/orders` | Melihat semua pesanan |
| GET | `/orders/:id` | Melihat detail pesanan |
| POST | `/orders` | Membuat pesanan |
| PUT | `/orders/:id/status` | Mengubah status pesanan |
| DELETE | `/orders/:id` | Menghapus pesanan |

### Users

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/users` | Melihat semua pengguna |
| GET | `/users/:id` | Melihat detail pengguna |
| POST | `/users` | Menambahkan pengguna |

## ERD dan Rancangan Database

Dokumentasi ERD dan rancangan database akan ditambahkan pada bagian dokumentasi database.

## Bukti Pengujian API

Bukti pengujian endpoint menggunakan Swagger akan ditambahkan berupa screenshot hasil pengujian.

## GitHub Repository

https://github.com/callmenilam/Project-Kantinku