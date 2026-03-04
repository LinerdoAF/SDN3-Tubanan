# Panduan Instalasi SD Negeri 3 Tubanan Website

## Requirements

### Backend (Laravel)
- PHP >= 8.1
- Composer
- MySQL/MariaDB
- Node.js & NPM (untuk build assets)

### Frontend (React)
- Node.js >= 18
- NPM atau Yarn

## Instalasi Backend (Laravel)

### 1. Clone atau Extract Project
```bash
cd backend
```

### 2. Install Dependencies
```bash
composer install
```

### 3. Setup Environment
```bash
cp .env.example .env
```

Edit file `.env` dan sesuaikan konfigurasi database:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=sdn3_tubanan
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 4. Generate Application Key
```bash
php artisan key:generate
```

### 5. Create Database
Buat database MySQL:
```sql
CREATE DATABASE sdn3_tubanan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 6. Run Migrations & Seeders
```bash
php artisan migrate --seed
```

Ini akan membuat tabel dan data awal termasuk:
- Admin: admin@sdn3tubanan.sch.id / admin123
- User: user@sdn3tubanan.sch.id / user123

### 7. Create Storage Link
```bash
php artisan storage:link
```

### 8. Set Permissions (Linux/Mac)
```bash
chmod -R 775 storage bootstrap/cache
```

### 9. Run Development Server
```bash
php artisan serve
```

Backend akan berjalan di `http://localhost:8000`

## Instalasi Frontend (React)

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

## Testing

### Login sebagai Admin
- URL: `http://localhost:3000/login`
- Email: `admin@sdn3tubanan.sch.id`
- Password: `admin123`

### Login sebagai User
- URL: `http://localhost:3000/login`
- Email: `user@sdn3tubanan.sch.id`
- Password: `user123`

## Build untuk Production

### Backend
Tidak ada build khusus untuk backend. Pastikan:
```bash
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend
```bash
cd frontend
npm run build
```

File build akan ada di `frontend/dist`

## Deployment

### Backend (Laravel)
1. Upload semua file ke server
2. Set document root ke folder `public`
3. Install dependencies: `composer install --optimize-autoloader --no-dev`
4. Copy `.env.example` ke `.env` dan sesuaikan konfigurasi
5. Run migrations: `php artisan migrate --seed`
6. Set permissions yang tepat untuk `storage` dan `bootstrap/cache`
7. Run optimization commands:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

### Frontend (React)
1. Build aplikasi: `npm run build`
2. Upload folder `dist` ke server
3. Configure web server (Nginx/Apache) untuk serving static files
4. Setup proxy untuk API calls ke backend Laravel

## Konfigurasi Web Server

### Nginx (Recommended)
```nginx
# Backend (Laravel)
server {
    listen 80;
    server_name api.sdn3tubanan.sch.id;
    root /path/to/backend/public;
    
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    
    index index.php;
    
    charset utf-8;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }
    
    error_page 404 /index.php;
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
    
    location ~ /\.(?!well-known).* {
        deny all;
    }
}

# Frontend (React)
server {
    listen 80;
    server_name sdn3tubanan.sch.id;
    root /path/to/frontend/dist;
    
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Proxy API calls to backend
    location /api {
        proxy_pass http://api.sdn3tubanan.sch.id;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    location /storage {
        proxy_pass http://api.sdn3tubanan.sch.id;
    }
}
```

## Troubleshooting

### CORS Issues
Pastikan di `config/cors.php` (Laravel) sudah diset dengan benar:
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:3000', 'https://yourdomain.com'],
```

### File Upload Issues
1. Check PHP upload limits di `php.ini`:
   ```ini
   upload_max_filesize = 20M
   post_max_size = 20M
   ```
2. Check folder permissions untuk `storage/app/public`

### Database Connection Error
1. Verify database credentials di `.env`
2. Ensure MySQL service is running
3. Check if database exists

### 404 on API Routes
1. Make sure `mod_rewrite` is enabled (Apache)
2. Check `.htaccess` file exists in `public` folder
3. Verify API routes in `routes/api.php`

## Support

Untuk bantuan lebih lanjut, silakan hubungi tim development atau buka issue di repository.

## License

This project is open-sourced software licensed under the MIT license.
