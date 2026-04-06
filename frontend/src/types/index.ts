export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  photo?: string;
  created_at: string;
  updated_at: string;
}

export interface Teacher {
  id: number;
  nama: string;
  image: string | null;
}

export interface Achievement {
  id: number;
  title: string;
  competition: string;
  student_name: string;
  level?: string;
  date: string;
  image?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Facility {
  id: number;
  name: string;
  description: string;
  image?: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface Gallery {
  id: number;
  title: string;
  image: string;
  category: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Setting {
  id: number;

  // Hero Section
  hero_title?: string;
  hero_subtitle?: string;

  // Sambutan
  sambutan?: string;
  principal_photo?: string;

  // Profil Sekolah
  visi?: string;
  misi?: string;

  // Informasi Umum
  npsn?: string;
  status?: string;
  akreditasi?: string;
  tahun_berdiri?: string;
  alamat?: string;

  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  image?: string;

  // 🔥 TAMBAHAN (INI YANG FIX ERROR KAMU)
  event_date?: string;

  created_at: string;
  updated_at: string;
  category_id: number;
  category?: Category;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}