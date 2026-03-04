import axios from 'axios';
import type { AuthResponse, User, Post, Teacher, Achievement, Facility, Gallery, PaginatedResponse } from '../types';


const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/login', { email, password }),
  
  register: (name: string, email: string, password: string, password_confirmation: string) =>
    api.post<AuthResponse>('/register', { name, email, password, password_confirmation }),
  
  logout: () => api.post('/logout'),
  
  me: () => api.get<User>('/me'),
};

// Posts API
export const postsAPI = {
  getAll: (params?: {
    page?: number;
    search?: string;
    category?: string;
  }) =>
    api.get<PaginatedResponse<Post>>('/posts', { params }),

  getOne: (id: number) =>
    api.get<Post>(`/posts/${id}`),

  getBySlug: (slug: string) => api.get<Post>(`/posts/slug/${slug}`),

  create: (data: FormData) =>
    api.post<Post>('/posts', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),

  update: (id: number, data: FormData) =>
    api.post<Post>(`/posts/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),

  delete: (id: number) =>
    api.delete(`/posts/${id}`),
};



// Teachers API
export const teachersAPI = {
  getAll: () => api.get<Teacher[]>('/teachers'),
  getOne: (id: number) => api.get<Teacher>(`/teachers/${id}`),
  create: (data: FormData) => api.post<Teacher>('/teachers', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id: number, data: FormData) => api.post<Teacher>(`/teachers/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id: number) => api.delete(`/teachers/${id}`),
};

// Achievements API
export const achievementsAPI = {
  getAll: () => api.get<Achievement[]>('/achievements'),

  getOne: (id: number) =>
    api.get<Achievement>(`/achievements/${id}`),

  create: (data: any) =>
    api.post<Achievement>('/achievements', data),

  update: (id: number, data: any) =>
    api.put<Achievement>(`/achievements/${id}`, data),

  delete: (id: number) =>
    api.delete(`/achievements/${id}`),
};

// Facilities API
export const facilitiesAPI = {
  getAll: () => api.get<Facility[]>('/facilities'),
  getOne: (id: number) => api.get<Facility>(`/facilities/${id}`),
  create: (data: FormData) => api.post<Facility>('/facilities', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id: number, data: FormData) => api.post<Facility>(`/facilities/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id: number) => api.delete(`/facilities/${id}`),
};

// Galleries API
export const galleriesAPI = {
  getAll: () => api.get<Gallery[]>('/galleries'),
  getOne: (id: number) => api.get<Gallery>(`/galleries/${id}`),
  create: (data: FormData) => api.post<Gallery>('/galleries', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id: number, data: FormData) => api.post<Gallery>(`/galleries/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id: number) => api.delete(`/galleries/${id}`),
};

// Settings API
export interface SchoolSetting {
  id: number;
  sambutan?: string;
  visi?: string;
  misi?: string;
  npsn?: string;
  status?: string;
  akreditasi?: string;
  tahun_berdiri?: string;
  alamat?: string;
  kepala_sekolah_nama?: string; 
  foto_kepala_sekolah?: string; 
}




// Settings API
export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (settings: any) => api.post('/settings', settings),
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;