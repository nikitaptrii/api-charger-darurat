# 🔋 API Charger Darurat

![CI Status](https://img.shields.io/github/actions/workflow/status/nikitaptrii/api-charger-darurat/ci.yml?label=CI%20Testing)
![Security Status](https://img.shields.io/github/actions/workflow/status/nikitaptrii/api-charger-darurat/security.yml?label=Security%20Scan)

## 1. Deskripsi Project

**API Charger Darurat** adalah RESTful API sederhana yang digunakan untuk mengelola data peminjaman charger darurat di lingkungan kampus. API ini memungkinkan pengguna untuk melakukan operasi CRUD (*Create, Read, Update, Delete*) terhadap data charger.

API ini dibangun menggunakan **Node.js** dan **Express**, dijalankan dalam *container* **Docker**, serta terintegrasi dengan **GitHub Actions** untuk otomatisasi *testing* dan *security scanning*.

### ✨ Fitur Utama
* Create data charger
* Read data charger
* Update data charger
* Delete data charger
* Format response JSON standar
* Docker containerization
* CI/CD dengan GitHub Actions

---

## 2. Dokumentasi API

**Base URL:** `http://localhost:3000`

### Endpoint List


| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/` | Menampilkan informasi status API |
| `GET` | `/chargers` | Mengambil semua data peminjaman charger |
| `GET` | `/chargers/:id` | Mengambil data charger spesifik berdasarkan ID |
| `POST` | `/chargers` | Menambahkan data peminjaman charger baru |
| `PUT` | `/chargers/:id` | Mengupdate data charger berdasarkan ID |
| `DELETE` | `/chargers/:id` | Menghapus data charger berdasarkan ID |

#### `GET /`
Menampilkan informasi status API.

**Response:**
```json
{
  "message": "API Charger Darurat Running"
}
```

#### `GET /chargers`
Mengambil semua data peminjaman charger.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "borrowerName": "Niki",
      "chargerType": "USB-C",
      "brand": "Anker",
      "room": "Lab 1",
      "status": "available"
    }
  ]
}
```

#### `GET /chargers/:id`
Mengambil data charger spesifik berdasarkan ID.

**Response Success:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "borrowerName": "Niki",
    "chargerType": "USB-C",
    "brand": "Anker",
    "room": "Lab 1",
    "status": "available"
  }
}
```
**Response Error:**
```json
{
  "success": false,
  "message": "Data charger tidak ditemukan"
}
```

#### `POST /chargers`
Menambahkan data peminjaman charger baru.

**Request Body:**
```json
{
  "borrowerName": "Niki",
  "chargerType": "USB-C",
  "brand": "Anker",
  "room": "Lab 1",
  "status": "available"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Data charger berhasil ditambahkan"
}
```

#### `PUT /chargers/:id`
Mengupdate data charger berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Data charger berhasil diupdate"
}
```

#### `DELETE /chargers/:id`
Menghapus data charger berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Data charger berhasil dihapus"
}
```

### Format Response Standar

> **Success Response**
```json
{
  "success": true,
  "message": "Operation success",
  "data": {}
}
```

> **Error Response**
```json
{
  "success": false,
  "message": "Error message"
}
```

---

## 3. Panduan Instalasi (Docker)

### Persyaratan
Pastikan sistem kamu sudah terinstall:
* [Docker](https://docs.docker.com/get-docker/)
* [Docker Compose](https://docs.docker.com/compose/install/)

### Menjalankan Aplikasi

1. **Clone repository:**
   ```bash
   git clone [https://github.com/nikitaptrii/api-charger-darurat.git](https://github.com/nikitaptrii/api-charger-darurat.git)
   ```

2. **Masuk ke direktori project:**
   ```bash
   cd api-charger-darurat
   ```

3. **Jalankan Docker:**
   ```bash
   docker compose up --build
   # atau menggunakan versi lama: docker-compose up --build
   ```

### Informasi Port

| Host Port | Container Port | Akses API |
| :--- | :--- | :--- |
| `3000` | `3000` | `http://localhost:3000` |

---

## 4. Alur Kerja Git

Project ini menggunakan metode **Feature Branch Workflow**. 

### Struktur Branch
* `main` → Branch Production
* `develop` → Branch Development (Pengembangan Utama)
* `feature/*` → Branch untuk pengembangan fitur baru
    * *Contoh: `feature/github-actions`, `feature/api-endpoints`*

### Conventional Commits
Penulisan commit pada project ini menggunakan standar [Conventional Commits](https://www.conventionalcommits.org/).
**Contoh commit:**
* `feat: add CRUD charger API with docker`
* `ci: add CI and security scan workflows`
* `fix: update error handling`

### Alur Integrasi (Workflow)
1. Buat *feature branch* dari `develop`.
2. Lakukan *coding* fitur.
3. *Commit* perubahan menggunakan *conventional commit*.
4. *Push* ke GitHub.
5. Lakukan *Pull Request* dan *Merge* ke `develop`.
6. Saat rilis, *Merge* `develop` ke `main`.

---

## 5. Status Automasi (GitHub Actions)

Project ini menggunakan GitHub Actions untuk otomatisasi **CI/CD**. Workflow akan berjalan secara otomatis setiap kali ada event *Push ke repository*, *Pull Request*, atau *Merge branch*.

* **CI Testing** (`.github/workflows/ci.yml`)
    * Menginstall *dependencies*
    * Menjalankan *unit testing*
    * Memverifikasi API berjalan dengan benar
* **Security Scan** (`.github/workflows/security.yml`)
    * Menjalankan `npm audit`
    * Mengecek *vulnerabilities* / kerentanan keamanan
    * Security scanning otomatis

---

## 6. Teknologi yang Digunakan

* **Node.js** & **Express.js** - *Backend framework*
* **Docker** - *Containerization*
* **GitHub Actions** - *CI/CD & Automation*
* **Jest** - *Testing Framework*

---

## Author

**Nikita Putri** 🎓 Universitas Padjadjaran  
💻 Teknik Informatika  

### Project Status
*Project ini dibuat untuk memenuhi tugas: RESTful API + Docker + Git Workflow + GitHub Actions.*
```

**Catatan:** Pada bagian awal file Markdown di atas, saya telah menambahkan tautan ke *Badge Status* GitHub Actions menggunakan layanan perisai (shields.io) yang mengarah ke *repository* kamu. Jika tautan badge tersebut belum muncul dengan benar di repository GitHub-mu nanti, kamu hanya perlu menyesuaikan URL pada parameternya. 

Apakah ada hal lain yang ingin kamu ubah atau tambahkan ke README ini, seperti instruksi testing lokal?