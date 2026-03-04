import { useEffect, useState } from 'react';
import { FiUsers, FiFileText, FiAward, FiImage } from 'react-icons/fi';
import { postsAPI, teachersAPI, achievementsAPI, galleriesAPI } from '../../services/api';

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
      const [posts, teachers, achievements, galleries] = await Promise.all([
        postsAPI.getAll(),
        teachersAPI.getAll(),
        achievementsAPI.getAll(),
        galleriesAPI.getAll(),
      ]);

      setStats({
        posts: posts.data.total || posts.data.data?.length || 0,
        teachers: teachers.data.length,
        achievements: achievements.data.length,
        galleries: galleries.data.length,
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
      color: 'bg-blue-500',
      lightColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    { 
      icon: FiUsers, 
      label: 'Total Guru', 
      value: stats.teachers,
      color: 'bg-green-500',
      lightColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    { 
      icon: FiAward, 
      label: 'Total Prestasi', 
      value: stats.achievements,
      color: 'bg-yellow-500',
      lightColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    },
    { 
      icon: FiImage, 
      label: 'Total Galeri', 
      value: stats.galleries,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Selamat datang di panel admin SD Negeri 3 Tubanan</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{card.label}</p>
                <h3 className="text-3xl font-bold text-gray-800">{card.value}</h3>
              </div>
              <div className={`${card.lightColor} ${card.textColor} p-4 rounded-full`}>
                <card.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/admin/posts"
              className="block p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
            >
              <h3 className="font-semibold text-gray-800">Kelola Postingan</h3>
              <p className="text-sm text-gray-600">Tambah, edit, atau hapus postingan berita</p>
            </a>
            <a
              href="/admin/teachers"
              className="block p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <h3 className="font-semibold text-gray-800">Kelola Guru</h3>
              <p className="text-sm text-gray-600">Atur data guru dan tenaga kependidikan</p>
            </a>
            <a
              href="/admin/achievements"
              className="block p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors"
            >
              <h3 className="font-semibold text-gray-800">Kelola Prestasi</h3>
              <p className="text-sm text-gray-600">Tambahkan prestasi siswa terbaru</p>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Informasi Sistem</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Versi Sistem</span>
              <span className="font-semibold text-gray-800">1.0.0</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">Status Server</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                Online
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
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
