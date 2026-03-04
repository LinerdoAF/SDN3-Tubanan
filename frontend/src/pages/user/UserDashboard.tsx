import { Link } from 'react-router-dom';
import { FiUser, FiLogOut } from 'react-icons/fi';

interface UserDashboardProps {
  user: any;
  onLogout: () => void;
}

const UserDashboard = ({ user, onLogout }: UserDashboardProps) => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                  SD
                </div>
                <span className="font-bold text-gray-800">SD Negeri 3 Tubanan</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-gray-600 hover:text-gray-800">
                Kembali ke Website
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white">
              <FiUser size={40} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{user?.name}</h1>
              <p className="text-gray-600">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                {user?.role === 'admin' ? 'Administrator' : 'User'}
              </span>
            </div>
          </div>

          <div className="border-t pt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard Pengguna</h2>
            <p className="text-gray-600 mb-6">
              Selamat datang di dashboard pengguna. Halaman ini akan dikembangkan lebih lanjut untuk menampilkan informasi dan fitur khusus pengguna.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Informasi Akun</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Status: Aktif</li>
                  <li>Terdaftar sejak: {new Date(user?.created_at).toLocaleDateString('id-ID')}</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/" className="text-primary-600 hover:text-primary-700">Beranda</Link></li>
                  <li><Link to="/profil" className="text-primary-600 hover:text-primary-700">Profil Sekolah</Link></li>
                  <li><Link to="/berita" className="text-primary-600 hover:text-primary-700">Berita</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
