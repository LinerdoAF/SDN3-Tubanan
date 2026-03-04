# Website SD Negeri 3 Tubanan

Website profesional untuk SD Negeri 3 Tubanan dengan fitur CRUD lengkap dan panel admin/user.

## Tech Stack
- **Backend**: Laravel 11
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: MySQL

## Fitur

### Frontend (Public)
1. Home
2. Sambutan Kepala Sekolah
3. Visi & Misi
4. Daftar Guru
5. Prestasi
6. Postingan Terbaru
7. Fasilitas
8. Galeri
9. Lokasi (Maps)

### Panel Admin
- Manajemen Konten (CRUD)
- Manajemen Guru
- Manajemen Prestasi
- Manajemen Postingan
- Manajemen Fasilitas
- Manajemen Galeri

### Panel User
- Lihat Dashboard
- Profile Management

## Instalasi

### Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

## Default Admin Credentials
- Email: admin@sdn3tubanan.sch.id
- Password: admin123

## Default User Credentials
- Email: user@sdn3tubanan.sch.id
- Password: user123

## Struktur Database

### Users
- id, name, email, password, role (admin/user), created_at, updated_at

### Posts
- id, title, slug, content, image, author_id, published_at, created_at, updated_at

### Teachers
- id, name, nip, position, education, photo, created_at, updated_at

### Achievements
- id, title, description, date, image, created_at, updated_at

### Facilities
- id, name, description, image, created_at, updated_at

### Galleries
- id, title, image, category, created_at, updated_at

### Settings
- id, key, value, created_at, updated_at

## License
MIT
