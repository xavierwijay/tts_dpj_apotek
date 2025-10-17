# Sistem API Manajemen Karyawan

REST API berbasis Flask untuk mengelola data karyawan dengan integrasi database MySQL.

## Fitur

- Operasi CRUD lengkap untuk karyawan
- Fungsi pencarian
- Dukungan pagination
- Validasi input
- Error handling
- Fungsi soft delete
- Integrasi database MySQL

## Petunjuk Instalasi

### Prasyarat

- Python 3.7+
- MySQL Server
- pip (Python package installer)

### Instalasi

1. **Navigasi ke direktori proyek**
   ```powershell
   cd d:\Asdos\tts_dpj\be
   ```

2. **Buat virtual environment**
   ```powershell
   python -m venv venv
   ```

3. **Aktifkan virtual environment**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
   
   > **Catatan:** Jika Anda mendapat error execution policy, jalankan:
   > ```powershell
   > Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   > ```

4. **Install dependencies**
   ```powershell
   pip install -r requirements.txt
   ```

5. **Setup database MySQL**
   - Pastikan MySQL Server sudah terinstall dan berjalan
   - Koneksi ke MySQL dan buat database:
   ```sql
   CREATE DATABASE employee_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

6. **Konfigurasi environment variables**
   - Copy `.env.example` ke `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
   - Edit file `.env` dan update konfigurasi database:
   ```env
   # Konfigurasi Database
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=employee_db
   DB_USER=root
   DB_PASSWORD=password_mysql_anda
   
   # Konfigurasi Aplikasi
   SECRET_KEY=kunci-rahasia-anda
   FLASK_ENV=development
   FLASK_DEBUG=True
   ```

7. **Inisialisasi database dengan data contoh**
   ```powershell
   python init_db.py
   ```
   
   > **Opsional:** Untuk reset database (hapus semua data dan buat ulang):
   > ```powershell
   > python init_db.py --reset
   > ```

8. **Jalankan aplikasi**
   ```powershell
   python app.py
   ```

## Panduan Cepat

### Untuk Pengguna Windows PowerShell:

1. **Cek Prasyarat**
   ```powershell
   # Cek versi Python (harus 3.7+)
   python --version
   
   # Cek apakah MySQL berjalan
   mysql --version
   ```

2. **Setup dalam 5 menit**
   ```powershell
   # Navigasi ke proyek
   cd d:\Asdos\tts_dpj\be
   
   # Buat dan aktifkan virtual environment
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Copy file environment
   Copy-Item .env.example .env
   
   # Edit file .env dengan kredensial MySQL Anda
   notepad .env
   
   # Buat database (jalankan ini di MySQL)
   # CREATE DATABASE employee_db;
   
   # Inisialisasi database dengan data contoh
   python init_db.py
   
   # Jalankan server
   python app.py
   ```

3. **Test API**
   Buka browser dan kunjungi: `http://localhost:5000/api/health`

API akan tersedia di `http://localhost:5000`

## Pemecahan Masalah

### Masalah Umum:

1. **Error PowerShell Execution Policy**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. **Error Koneksi MySQL**
   - Pastikan service MySQL berjalan
   - Periksa kredensial di file `.env`
   - Verifikasi database `employee_db` sudah ada

3. **Port Sudah Digunakan**
   - Ubah port di file `.env`: `PORT=5001`
   - Atau matikan proses yang menggunakan port 5000:
   ```powershell
   netstat -ano | findstr :5000
   taskkill /PID <NOMOR_PID> /F
   ```

4. **Error Import Module**
   - Pastikan virtual environment sudah diaktifkan
   - Install ulang requirements: `pip install -r requirements.txt`

## Endpoint API

### Health Check
- `GET /api/health` - Cek apakah API berjalan

### Operasi Karyawan
- `GET /api/employees` - Dapatkan semua karyawan (dengan pagination dan pencarian)
- `GET /api/employees/{id}` - Dapatkan karyawan tertentu
- `POST /api/employees` - Buat karyawan baru
- `PUT /api/employees/{id}` - Update karyawan yang ada
- `DELETE /api/employees/{id}` - Hapus karyawan (soft delete)

### Parameter Query untuk GET /api/employees
- `page` - Nomor halaman (default: 1)
- `per_page` - Item per halaman (default: 10, max: 100)
- `search` - Query pencarian (mencari di nama, email, posisi, departemen)

## Struktur Data Karyawan

```json
{
  "id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@company.com",
  "phone": "+1-555-0101",
  "position": "Software Engineer",
  "department": "Engineering",
  "salary": 75000.00,
  "hire_date": "2023-01-15",
  "is_active": true,
  "created_at": "2023-01-15T10:30:00",
  "updated_at": "2023-01-15T10:30:00"
}
```

### Buat Karyawan (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/employees" `
  -Method Post `
  -ContentType "application/json" `
  -Body @'
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@company.com",
  "phone": "+1-555-0101",
  "position": "Software Engineer",
  "department": "Engineering",
  "salary": 75000.00,
  "hire_date": "2023-01-15"
}
'@
```

### Dapatkan Semua Karyawan (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/employees" -Method Get
```

### Cari Karyawan (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/employees?search=john&page=1&per_page=10" -Method Get
```

### Update Karyawan (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/employees/1" `
  -Method Put `
  -ContentType "application/json" `
  -Body @'
{
  "salary": 80000.00,
  "position": "Senior Software Engineer"
}
'@
```

### Hapus Karyawan (PowerShell)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/employees/1" -Method Delete
```

## Contoh Pemanggilan API (cURL)

### Buat Karyawan
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@company.com",
    "phone": "+1-555-0101",
    "position": "Software Engineer",
    "department": "Engineering",
    "salary": 75000.00,
    "hire_date": "2023-01-15"
  }'
```

### Dapatkan Semua Karyawan
```bash
curl http://localhost:5000/api/employees
```

### Cari Karyawan
```bash
curl "http://localhost:5000/api/employees?search=john&page=1&per_page=10"
```

### Update Karyawan
```bash
curl -X PUT http://localhost:5000/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "salary": 80000.00,
    "position": "Senior Software Engineer"
  }'
```

### Hapus Karyawan
```bash
curl -X DELETE http://localhost:5000/api/employees/1
```

## Format Response

Semua response API mengikuti format ini:

```json
{
  "success": true/false,
  "data": {...}, // Hadir pada operasi yang berhasil
  "message": "Pesan deskriptif",
  "error": "Detail error", // Hadir pada error
  "errors": {...} // Hadir pada validation errors
}
```

## Skema Database

Tabel `employees` termasuk:
- `id` (Primary Key)
- `first_name` (Wajib)
- `last_name` (Wajib)
- `email` (Wajib, Unik)
- `phone` (Opsional)
- `position` (Wajib)
- `department` (Opsional)
- `salary` (Opsional, Decimal)
- `hire_date` (Date)
- `is_active` (Boolean, untuk soft delete)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## Teknologi yang Digunakan

- Flask - Web framework
- SQLAlchemy - ORM
- MySQL - Database
- Marshmallow - Serialization/Validation
- Flask-CORS - Cross-origin resource sharing
- PyMySQL - MySQL connector

## Development

### Menjalankan dalam Mode Development (PowerShell)
```powershell
# Set environment variables untuk development
$env:FLASK_ENV="development"
$env:FLASK_DEBUG="True"
python app.py
```

### Alternatif: Menggunakan Flask CLI
```powershell
# Aktifkan virtual environment terlebih dahulu
.\venv\Scripts\Activate.ps1

# Set Flask app
$env:FLASK_APP="app.py"
$env:FLASK_ENV="development"

# Jalankan dengan Flask CLI
flask run --host=0.0.0.0 --port=5000
```

### Perintah Manajemen Database
```powershell
# Inisialisasi database dengan data contoh
python init_db.py

# Reset database (PERINGATAN: Menghapus semua data)
python init_db.py --reset

# Cek koneksi database (Anda bisa buat script ini)
python -c "from app import create_app, db; app = create_app(); app.app_context().push(); print('Koneksi database berhasil!' if db.engine.execute('SELECT 1').scalar() == 1 else 'Koneksi gagal')"
```