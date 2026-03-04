# PANDUAN INSTALASI LENGKAP - SD NEGERI 3 TUBANAN WEBSITE

## 📋 PERSIAPAN

### Yang Anda Butuhkan:
1. **XAMPP** atau **Laragon** (untuk PHP & MySQL)
2. **Composer** (untuk Laravel)
3. **Node.js** (untuk React)
4. **Text Editor** (VS Code, Sublime, atau Notepad++)

---

## 🔽 LANGKAH 1: DOWNLOAD & EXTRACT PROJECT

1. Download file `sdn3-tubanan.zip` yang sudah saya berikan
2. Extract file ZIP tersebut ke folder yang mudah diakses
   - Contoh: `C:\xampp\htdocs\sdn3-tubanan`
   - Atau: `C:\laragon\www\sdn3-tubanan`

Setelah di-extract, struktur folder akan seperti ini:
```
sdn3-tubanan/
├── backend/        ← Laravel (Backend)
├── frontend/       ← React (Frontend)
├── README.md
├── INSTALLATION.md
├── FEATURES.md
└── PROJECT_OVERVIEW.md
```

---

## 🔧 LANGKAH 2: INSTALL SOFTWARE YANG DIBUTUHKAN

### A. Install XAMPP (jika belum punya)
1. Download dari: https://www.apachefriends.org/
2. Install seperti biasa
3. Jalankan **Apache** dan **MySQL** dari XAMPP Control Panel

### B. Install Composer (untuk Laravel)
1. Download dari: https://getcomposer.org/download/
2. Install dengan klik Next-Next
3. Setelah install, buka Command Prompt (CMD) dan ketik:
   ```
   composer --version
   ```
   Jika muncul versi composer, berarti sudah berhasil

### C. Install Node.js (untuk React)
1. Download dari: https://nodejs.org/ (pilih versi LTS)
2. Install dengan klik Next-Next
3. Setelah install, buka CMD dan ketik:
   ```
   node --version
   npm --version
   ```
   Jika muncul versi, berarti sudah berhasil

---

## 🗄️ LANGKAH 3: SETUP DATABASE

### A. Buat Database MySQL
1. Buka browser, akses: http://localhost/phpmyadmin
2. Klik tab "**Databases**" di atas
3. Di kolom "**Create database**", ketik: `sdn3_tubanan`
4. Pilih "**utf8mb4_unicode_ci**" di dropdown
5. Klik tombol "**Create**"

Database sudah siap! ✅

---

## 🔙 LANGKAH 4: SETUP BACKEND (LARAVEL)

### A. Buka Command Prompt (CMD)
- Windows: Tekan `Win + R`, ketik `cmd`, Enter
- Atau: Klik kanan di folder `backend`, pilih "Git Bash Here" atau "Open in Terminal"

### B. Masuk ke Folder Backend
```bash
cd C:\xampp\htdocs\sdn3-tubanan\backend
```
**Ganti path sesuai lokasi extract Anda!**

### C. Install Dependencies Laravel
```bash
composer install
```
Tunggu sampai selesai (5-10 menit tergantung internet)

### D. Copy File Environment
```bash
copy .env.example .env
```
(Di Mac/Linux gunakan: `cp .env.example .env`)

### E. Edit File .env
1. Buka file `.env` yang ada di folder `backend` dengan text editor
2. Cari baris ini:
   ```
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=sdn3_tubanan
   DB_USERNAME=root
   DB_PASSWORD=
   ```

3. **PENTING**: Sesuaikan dengan setting MySQL Anda:
   - `DB_DATABASE` → nama database yang tadi dibuat (`sdn3_tubanan`)
   - `DB_USERNAME` → username MySQL (default: `root`)
   - `DB_PASSWORD` → password MySQL (default: kosong/blank)
   
   **Jika pakai Laragon**, password biasanya kosong
   **Jika pakai XAMPP**, password juga biasanya kosong

4. Save file `.env`

### F. Generate Application Key
Di CMD yang sama, jalankan:
```bash
php artisan key:generate
```

### G. Jalankan Migration & Seeder
```bash
php artisan migrate --seed
```
Ini akan membuat tabel dan data contoh di database

### H. Buat Storage Link
```bash
php artisan storage:link
```

### I. Jalankan Laravel Server
```bash
php artisan serve
```

**JANGAN TUTUP CMD INI!** Biarkan tetap jalan.

Sekarang backend sudah jalan di: http://localhost:8000

---

## 🎨 LANGKAH 5: SETUP FRONTEND (REACT)

### A. Buka Command Prompt BARU (CMD kedua)
Buka CMD baru karena CMD pertama masih jalan untuk Laravel

### B. Masuk ke Folder Frontend
```bash
cd C:\xampp\htdocs\sdn3-tubanan\frontend
```

### C. Install Dependencies React
```bash
npm install
```
Tunggu sampai selesai (5-10 menit)

### D. Jalankan React Development Server
```bash
npm run dev
```

**JANGAN TUTUP CMD INI!** Biarkan tetap jalan.

Biasanya akan muncul pesan seperti:
```
  VITE v5.0.11  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

## 🎉 LANGKAH 6: AKSES WEBSITE

Sekarang Anda punya 2 CMD yang jalan:
- **CMD 1**: Laravel Backend (http://localhost:8000)
- **CMD 2**: React Frontend (http://localhost:3000)

### Buka Website:
1. Buka browser (Chrome, Firefox, dll)
2. Akses: **http://localhost:3000**
3. Website akan terbuka! 🎊

### Login ke Panel Admin:
1. Klik tombol "**Login**" di pojok kanan atas
2. Masukkan:
   - **Email**: `admin@sdn3tubanan.sch.id`
   - **Password**: `admin123`
3. Klik "**Login**"
4. Anda akan masuk ke Panel Admin

### Login sebagai User Biasa:
- **Email**: `user@sdn3tubanan.sch.id`
- **Password**: `user123`

---

## 📁 DIMANA LETAKNYA CODE-CODE PENTING?

### BACKEND (Laravel):

```
backend/
├── app/
│   ├── Models/
│   │   ├── User.php                    ← Model User (tabel users)
│   │   └── Models.php                  ← Model lainnya (Post, Teacher, dll)
│   │
│   └── Http/
│       ├── Controllers/Api/
│       │   ├── AuthController.php      ← Login/Register/Logout
│       │   ├── PostController.php      ← CRUD Postingan
│       │   └── ResourceControllers.php ← CRUD Guru, Prestasi, dll
│       │
│       └── Middleware/
│           └── AdminMiddleware.php     ← Cek user admin atau bukan
│
├── database/
│   ├── migrations/                     ← Schema database
│   │   ├── 2024_01_01_000000_create_users_table.php
│   │   ├── 2024_01_01_000001_create_posts_table.php
│   │   └── 2024_01_01_000002_create_school_tables.php
│   │
│   └── seeders/
│       └── DatabaseSeeder.php          ← Data contoh
│
├── routes/
│   └── api.php                         ← Semua route API
│
├── .env                                ← Konfigurasi (database, dll)
└── composer.json                       ← Dependencies Laravel
```

### FRONTEND (React):

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx                  ← Menu navigasi atas
│   │   └── Footer.tsx                  ← Footer bawah
│   │
│   ├── layouts/
│   │   ├── MainLayout.tsx              ← Layout halaman publik
│   │   └── AdminLayout.tsx             ← Layout panel admin
│   │
│   ├── pages/
│   │   ├── HomePage.tsx                ← Halaman Beranda
│   │   ├── ProfilePage.tsx             ← Halaman Profil (Visi Misi)
│   │   ├── TeachersPage.tsx            ← Halaman Guru
│   │   ├── AchievementsPage.tsx        ← Halaman Prestasi
│   │   ├── LoginPage.tsx               ← Halaman Login
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx      ← Dashboard Admin
│   │   │   └── AdminPages.tsx          ← Halaman CRUD Admin
│   │   │
│   │   └── user/
│   │       └── UserDashboard.tsx       ← Dashboard User
│   │
│   ├── services/
│   │   └── api.ts                      ← Semua fungsi API (login, CRUD, dll)
│   │
│   ├── types/
│   │   └── index.ts                    ← TypeScript types
│   │
│   ├── App.tsx                         ← File utama (routing)
│   ├── main.tsx                        ← Entry point
│   └── index.css                       ← Style global
│
├── index.html                          ← HTML utama
├── package.json                        ← Dependencies React
├── tailwind.config.js                  ← Konfigurasi Tailwind (warna, dll)
└── vite.config.ts                      ← Konfigurasi Vite
```

---

## 🎨 CARA MENGUBAH WARNA / DESIGN

### Ubah Warna Primary (Biru Langit):
File: `frontend/tailwind.config.js`

Cari bagian ini:
```javascript
colors: {
  primary: {
    50: '#e6f2ff',
    100: '#b3d9ff',
    // ... dst
    500: '#0073e6',  ← Warna utama, ganti ini!
  },
}
```

### Ubah Logo/Nama Sekolah:
File: `frontend/src/components/Navbar.tsx` dan `Footer.tsx`

Cari bagian:
```tsx
<h1 className="text-xl font-bold">SD Negeri 3 Tubanan</h1>
```

---

## 🔧 CARA EDIT KONTEN

### 1. Edit Sambutan Kepala Sekolah:
- Login sebagai Admin
- Klik menu "**Pengaturan**"
- Edit field "**Principal Message**"
- Save

### 2. Edit Visi Misi:
- Login sebagai Admin
- Klik menu "**Pengaturan**"
- Edit field "**Vision**" dan "**Mission**"
- Save

### 3. Tambah Guru:
- Login sebagai Admin
- Klik menu "**Guru**"
- Klik tombol "**Tambah Guru**"
- Isi form
- Upload foto
- Save

### 4. Tambah Postingan:
- Login sebagai Admin
- Klik menu "**Postingan**"
- Klik tombol "**Tambah Postingan**"
- Isi judul dan konten
- Upload gambar
- Save

---

## ❓ TROUBLESHOOTING

### Problem: `composer: command not found`
**Solusi**: Composer belum terinstall. Install dari https://getcomposer.org/

### Problem: `npm: command not found`
**Solusi**: Node.js belum terinstall. Install dari https://nodejs.org/

### Problem: Error saat `php artisan migrate`
**Solusi**: 
1. Pastikan MySQL sudah jalan di XAMPP/Laragon
2. Cek file `.env` → pastikan database name, username, password benar
3. Pastikan database `sdn3_tubanan` sudah dibuat di phpMyAdmin

### Problem: Frontend tidak bisa connect ke Backend
**Solusi**:
1. Pastikan Laravel server jalan di CMD pertama (`php artisan serve`)
2. Pastikan backend jalan di `http://localhost:8000`
3. Cek file `frontend/vite.config.ts` → proxy sudah benar

### Problem: Port 8000 atau 3000 sudah dipakai
**Solusi**:
- Laravel: Jalankan dengan port lain
  ```bash
  php artisan serve --port=8080
  ```
- React: Edit `frontend/vite.config.ts`, ubah port di bagian `server`

---

## 📞 BUTUH BANTUAN?

Jika masih ada error atau bingung, catat:
1. Error message yang muncul
2. Di langkah mana error terjadi
3. Screenshot jika perlu

Lalu tanyakan ke saya dengan detail errornya!

---

## ✅ CHECKLIST

- [ ] XAMPP/Laragon terinstall dan MySQL jalan
- [ ] Composer terinstall
- [ ] Node.js terinstall
- [ ] Database `sdn3_tubanan` sudah dibuat
- [ ] File `.env` backend sudah diedit
- [ ] `composer install` berhasil
- [ ] `php artisan migrate --seed` berhasil
- [ ] Laravel server jalan (`php artisan serve`)
- [ ] `npm install` di frontend berhasil
- [ ] React server jalan (`npm run dev`)
- [ ] Bisa akses http://localhost:3000
- [ ] Bisa login sebagai admin

Jika semua checklist ✅, website siap digunakan! 🎉
