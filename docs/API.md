# Dokumentasi API Kantinku

## 1. Tentang API Kantinku

Kantinku adalah aplikasi backend yang digunakan untuk mengelola data kantin. Aplikasi ini dapat digunakan untuk mengatur data produk, menu makanan dan minuman, pesanan, serta pengguna.

Project ini dibuat menggunakan NestJS, TypeScript, dan PostgreSQL.

## 2. Alamat API

Untuk menjalankan API secara lokal, gunakan alamat berikut:

```text
http://localhost:3000
```

## 3. Dokumentasi Swagger

Swagger digunakan untuk melihat dan mencoba fitur API Kantinku.

Untuk membuka Swagger, kunjungi alamat:

```text
http://localhost:3000/api
```

Melalui Swagger, kita bisa mencoba setiap fitur API tanpa harus membuat tampilan aplikasi terlebih dahulu.

## 4. Daftar Fitur API

### A. Products (Produk)

Bagian ini digunakan untuk mengatur data produk.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/products` | Melihat semua produk |
| GET | `/products/:id` | Melihat produk berdasarkan ID |
| POST | `/products` | Menambahkan produk baru |
| PUT | `/products/:id` | Mengubah data produk |
| DELETE | `/products/:id` | Menghapus produk |

### B. Menus (Menu)

Bagian ini digunakan untuk mengatur menu makanan, minuman, dan snack.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/menus` | Melihat semua menu |
| GET | `/menus/:id` | Melihat menu berdasarkan ID |
| POST | `/menus` | Menambahkan menu baru |
| PUT | `/menus/:id` | Mengubah data menu |
| DELETE | `/menus/:id` | Menghapus menu |

### C. Orders (Pesanan)

Bagian ini digunakan untuk mengatur pesanan pelanggan.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/orders` | Melihat semua pesanan |
| GET | `/orders/:id` | Melihat pesanan berdasarkan ID |
| POST | `/orders` | Membuat pesanan baru |
| PUT | `/orders/:id/status` | Mengubah status pesanan |
| DELETE | `/orders/:id` | Menghapus pesanan |

### D. Users (Pengguna)

Bagian ini digunakan untuk mengatur data pengguna.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/users` | Melihat semua pengguna |
| GET | `/users/:id` | Melihat pengguna berdasarkan ID |
| POST | `/users` | Menambahkan pengguna baru |

## 5. Contoh Penggunaan API

Contoh berikut adalah cara menambahkan produk baru melalui API.

**Method:** POST

**Endpoint:**
```text
/products
```

**Data yang dikirim:**
```json
{
  "name": "Nasi Goreng",
  "description": "Nasi goreng telur dan ayam",
  "price": 15000,
  "stock": 20
}
```

Data tersebut digunakan untuk menambahkan produk Nasi Goreng dengan harga Rp15.000 dan stok 20.

## 6. Pengujian API

Pengujian dilakukan menggunakan Swagger. Setiap fitur dicoba untuk memastikan API dapat berjalan dengan baik.

### A. Hasil Pengujian Products

| Method | Endpoint | Hasil |
|---|---|---|
| GET | `/products` | Berhasil |
| GET | `/products/:id` | Berhasil |
| POST | `/products` | Berhasil |
| PUT | `/products/:id` | Berhasil |
| DELETE | `/products/:id` | Berhasil |

### B. Hasil Pengujian Menus

| Method | Endpoint | Hasil |
|---|---|---|
| GET | `/menus` | Berhasil |
| GET | `/menus/:id` | Berhasil |
| POST | `/menus` | Berhasil |
| PUT | `/menus/:id` | Berhasil |
| DELETE | `/menus/:id` | Berhasil |

### C. Hasil Pengujian Orders

| Method | Endpoint | Hasil |
|---|---|---|
| GET | `/orders` | Berhasil |
| GET | `/orders/:id` | Berhasil |
| POST | `/orders` | Berhasil |
| PUT | `/orders/:id/status` | Berhasil |
| DELETE | `/orders/:id` | Berhasil |

### D. Hasil Pengujian Users

| Method | Endpoint | Hasil |
|---|---|---|
| GET | `/users` | Berhasil |
| GET | `/users/:id` | Berhasil |
| POST | `/users` | Berhasil |

Berdasarkan pengujian yang telah dilakukan, seluruh endpoint API Kantinku berhasil dijalankan tanpa mengalami error.

## 7. Kesimpulan

API Kantinku dibuat untuk memudahkan pengelolaan data kantin, mulai dari produk, menu, pesanan, hingga pengguna. Dengan bantuan Swagger, fitur-fitur API dapat dilihat dan dicoba dengan lebih mudah.

Berdasarkan hasil pengujian, seluruh fitur API telah berhasil dijalankan sesuai dengan fungsinya.