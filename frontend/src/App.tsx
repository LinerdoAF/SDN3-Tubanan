import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminPostCreate from './pages/admin/AdminPostCreate';
import AdminEditPost from './pages/admin/AdminEditPost';
import NewsDetailPage from './pages/NewsDetailPage';


// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/admin/LoginPage';
import ProfilePage from './pages/ProfilePage';
import TeachersPage from './pages/TeachersPage';
import AchievementsPage from './pages/AchievementsPage';
import { NewsPage, FacilitiesPage, GalleryPage } from './pages/PublicPages';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPosts from './components/Admin/AdminPosts';
import AdminAchievements from './components/Admin/AdminAchievements';
import AdminFacilities from './components/Admin/AdminFacilities';
import AdminSettings from './components/Admin/AdminSettings';

import { AdminTeachers, AdminGalleries } from './pages/admin/AdminPages';
// User Pages
import UserDashboard from './pages/user/UserDashboard';

import { authAPI } from './services/api';
import type { User } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const response = await authAPI.me();
        setUser(response.data);
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 rounded-full border-primary-500 border-t-transparent animate-spin"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Public Routes */}
       <Route path="/" element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route index element={<HomePage />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="guru" element={<TeachersPage />} />
          <Route path="prestasi" element={<AchievementsPage />} />

          <Route path="berita" element={<NewsPage />} />
          <Route path="berita/:slug" element={<NewsDetailPage />} />

          <Route path="fasilitas" element={<FacilitiesPage />} />
          <Route path="galeri" element={<GalleryPage />} />
        </Route>

        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to={user.role === 'admin' ? '/admin' : '/user'} />
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            user?.role === 'admin' ? (
              <AdminLayout user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="posts" element={<AdminPosts />} />
          <Route path="posts/create" element={<AdminPostCreate />} />
          <Route path="posts/edit/:id" element={<AdminEditPost />} />
          <Route path="teachers" element={<AdminTeachers />} />
          <Route path="achievements" element={<AdminAchievements />} />
          <Route path="facilities" element={<AdminFacilities />} />
          <Route path="galleries" element={<AdminGalleries />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
        {/* User Routes */}
        <Route
          path="/user"
          element={
            user ? (
              <UserDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
