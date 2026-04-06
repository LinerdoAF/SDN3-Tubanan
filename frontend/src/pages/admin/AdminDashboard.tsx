import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiFileText, FiAward, FiImage } from 'react-icons/fi';
import { postsAPI, teachersAPI, galleriesAPI } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    posts: 0,
    teachers: 0,
    achievements: 0,
    galleries: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [postsRes, teachersRes, galleriesRes] =
        await Promise.all([
          postsAPI.getAll(),
          teachersAPI.getAll(),
          galleriesAPI.getAll(),
        ]);

      // ✅ FIX: support semua bentuk response API
      const postsData = postsRes.data?.data || postsRes.data || [];

      // ✅ FIX: anti error + fleksibel
      const achievementsCount = postsData.filter((post: any) => {
        const type = String(post.type || '').toLowerCase();
        const category = String(post.category || '').toLowerCase();
        const title = String(post.title || '').toLowerCase();

        return (
          type.includes('prestasi') ||
          category.includes('prestasi') ||
          title.includes('juara')
        );
      }).length;

      setStats({
        posts: postsData.length,
        teachers:
          teachersRes.data?.data?.length ||
          teachersRes.data?.length ||
          0,
        achievements: achievementsCount,
        galleries:
          galleriesRes.data?.data?.length ||
          galleriesRes.data?.length ||
          0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const statCards = [
    {
      icon: FiFileText,
      label: 'Total Postingan',
      value: stats.posts,
      lightColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      icon: FiUsers,
      label: 'Total Guru',
      value: stats.teachers,
      lightColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      icon: FiAward,
      label: 'Total Prestasi',
      value: stats.achievements,
      lightColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    },
    {
      icon: FiImage,
      label: 'Total Galeri',
      value: stats.galleries,
      lightColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600">
          Selamat datang di panel admin SD Negeri 3 Tubanan
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="p-6 transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm text-gray-600">{card.label}</p>
                <h3 className="text-3xl font-bold text-gray-800">
                  {card.value}
                </h3>
              </div>
              <div className={`${card.lightColor} ${card.textColor} p-4 rounded-full`}>
                <card.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* QUICK ACTIONS */}
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="space-y-3">
            <Link
              to="/admin/posts"
              className="block p-4 transition-colors rounded-lg bg-primary-50 hover:bg-primary-100"
            >
              <h3 className="font-semibold text-gray-800">
                Kelola Postingan
              </h3>
              <p className="text-sm text-gray-600">
                Tambah, edit, atau hapus postingan berita & prestasi
              </p>
            </Link>

            <Link
              to="/admin/teachers"
              className="block p-4 transition-colors rounded-lg bg-green-50 hover:bg-green-100"
            >
              <h3 className="font-semibold text-gray-800">
                Kelola Guru
              </h3>
              <p className="text-sm text-gray-600">
                Atur data guru dan tenaga kependidikan
              </p>
            </Link>

            <Link
              to="/admin/settings"
              className="block p-4 transition-colors rounded-lg bg-yellow-50 hover:bg-yellow-100"
            >
              <h3 className="font-semibold text-gray-800">
                Kelola Settings
              </h3>
              <p className="text-sm text-gray-600">
                Atur konfigurasi website sekolah
              </p>
            </Link>
          </div>
        </div>

        {/* SYSTEM INFO */}
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Informasi Sistem
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <span className="text-gray-600">Versi Sistem</span>
              <span className="font-semibold text-gray-800">1.0.0</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <span className="text-gray-600">Status Server</span>
              <span className="px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full">
                Online
              </span>
            </div>

            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Last Update</span>
              <span className="font-semibold text-gray-800">
                {new Date().toLocaleDateString('id-ID')}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;