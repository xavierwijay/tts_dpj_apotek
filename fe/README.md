# Frontend Employee Management System

Interface web untuk Sistem Manajemen Karyawan menggunakan HTML, CSS, dan JavaScript murni.

## Fitur

- ✅ **Antarmuka Modern** - Desain responsif dengan gradient dan animasi
- ✅ **CRUD Operations** - Tambah, lihat, edit, dan hapus karyawan
- ✅ **Pencarian Real-time** - Cari berdasarkan nama, email, posisi, atau departemen
- ✅ **Pagination** - Navigasi halaman dengan kontrol lengkap
- ✅ **Form Validation** - Validasi input dengan pesan error yang jelas
- ✅ **Responsive Design** - Berfungsi optimal di desktop, tablet, dan mobile
- ✅ **Loading States** - Indikator loading untuk pengalaman pengguna yang baik
- ✅ **Notifications** - Pesan sukses, error, dan informasi
- ✅ **Modal Windows** - Dialog untuk form dan konfirmasi

## Struktur File

```
fe/
├── index.html          # Halaman utama aplikasi
├── style.css           # Styling CSS dengan design modern
├── script.js           # JavaScript untuk functionality
└── README.md          # Dokumentasi frontend
```

## Setup dan Penggunaan

### Prasyarat

- Browser modern (Chrome, Firefox, Safari, Edge)
- Backend API harus sudah berjalan di `http://localhost:5000`

### Cara Menjalankan

1. **Pastikan Backend Berjalan**

   ```powershell
   # Di folder be/
   cd d:\Asdos\tts_dpj\be
   python app.py
   ```

2. **Buka Frontend**
   - Buka file `index.html` di browser, atau
   - Gunakan Live Server di VS Code, atau
   - Jalankan local server:
   ```powershell
   # Di folder fe/
   cd d:\Asdos\tts_dpj\fe
   python -m http.server 8000
   ```
   Kemudian buka `http://localhost:8000`

### Konfigurasi API

Jika backend berjalan di port lain, edit `script.js`:

```javascript
// Ubah baris ini sesuai dengan URL backend Anda
const API_BASE_URL = "http://localhost:5000/api";
```

## Panduan Penggunaan

### 1. Dashboard Utama

- Tampilan daftar karyawan dalam tabel responsif
- Informasi lengkap: nama, email, posisi, gaji, dll
- Status aktif/tidak aktif dengan badge berwarna

### 2. Menambah Karyawan Baru

- Klik tombol "Tambah Karyawan"
- Isi form dengan data yang diperlukan
- Field wajib: Nama Depan, Nama Belakang, Email, Posisi
- Field opsional: Telepon, Departemen, Gaji, Tanggal Masuk

### 3. Mengedit Karyawan

- Klik tombol "Edit" pada baris karyawan
- Form akan terisi otomatis dengan data saat ini
- Ubah data yang diperlukan dan simpan

### 4. Menghapus Karyawan

- Klik tombol "Hapus" pada baris karyawan
- Konfirmasi penghapusan di dialog yang muncul
- Data akan dihapus secara soft delete

### 5. Pencarian dan Filter

- Gunakan kolom pencarian di atas tabel
- Cari berdasarkan nama, email, posisi, atau departemen
- Tekan Enter atau klik tombol "Cari"
- Klik "Clear" untuk menghapus pencarian

### 6. Navigasi Halaman

- Gunakan kontrol pagination di bawah tabel
- Klik nomor halaman atau tombol "Sebelumnya/Selanjutnya"
- Informasi jumlah data ditampilkan di kiri

## Fitur Teknis

### API Integration

- Menggunakan Fetch API untuk komunikasi dengan backend
- Async/await untuk operasi asynchronous
- Error handling yang komprehensif
- Automatic retry untuk koneksi yang gagal

### User Experience

- **Loading States**: Spinner dan opacity saat memuat data
- **Form Validation**: Validasi real-time dengan pesan error
- **Notifications**: Toast messages untuk feedback
- **Responsive Design**: Optimal di semua ukuran layar
- **Keyboard Support**: Navigasi dengan keyboard

### CSS Features

- **CSS Grid & Flexbox**: Layout modern dan responsif
- **CSS Gradients**: Background dan tombol dengan gradient
- **CSS Animations**: Smooth transitions dan hover effects
- **CSS Variables**: Konsistensi warna dan spacing
- **Mobile-first**: Design responsif dari mobile ke desktop

### JavaScript Architecture

- **Modular Design**: Class-based organization
- **Separation of Concerns**: API, UI, dan Utils terpisah
- **Event Delegation**: Efficient event handling
- **State Management**: Global state untuk pagination dan pencarian

## Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | 60+     |
| Firefox | 55+     |
| Safari  | 11+     |
| Edge    | 79+     |

## Troubleshooting

### 1. Tidak bisa terhubung ke API

```
Error: Failed to fetch
```

**Solusi:**

- Pastikan backend berjalan di `http://localhost:5000`
- Cek CORS settings di backend
- Periksa firewall atau antivirus

### 2. Data tidak muncul

```
Tidak ada data karyawan yang ditemukan
```

**Solusi:**

- Jalankan `init_db.py` untuk membuat sample data
- Periksa koneksi database di backend
- Cek console browser untuk error JavaScript

### 3. Form tidak bisa disubmit

**Solusi:**

- Pastikan semua field wajib terisi
- Cek format email yang valid
- Periksa console untuk validation errors

### 4. Layout rusak di mobile

**Solusi:**

- Pastikan viewport meta tag ada di HTML
- Clear browser cache
- Periksa CSS media queries

## Customization

### Mengubah Tema Warna

Edit variabel di `style.css`:

```css
:root {
  --primary-color: #667eea;
  --success-color: #56ab2f;
  --danger-color: #ff416c;
  --warning-color: #ffc107;
}
```

### Menambah Field Baru

1. Tambah input di form HTML
2. Update validation di JavaScript
3. Tambah kolom di tabel

### Mengubah Items Per Page

Edit di `script.js`:

```javascript
let itemsPerPage = 10; // Ubah sesuai kebutuhan
```

## Performance Tips

1. **Lazy Loading**: Hanya load data yang diperlukan
2. **Debouncing**: Search dengan delay untuk mengurangi API calls
3. **Caching**: Cache data untuk mengurangi network requests
4. **Pagination**: Batasi jumlah data per halaman

## Keamanan

- Input sanitization di frontend dan backend
- CORS protection di backend
- SQL injection protection dengan ORM
- XSS protection dengan proper escaping

---

**Catatan**: Frontend ini dirancang untuk bekerja dengan Employee Management API. Pastikan backend sudah berjalan sebelum menggunakan interface ini.
