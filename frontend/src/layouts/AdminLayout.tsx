import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  FiHome, FiUsers, FiAward, FiBookOpen, FiImage, 
  FiSettings, FiMenu, FiX, FiLogOut, FiFileText 
} from 'react-icons/fi';
import { authAPI } from '../services/api';

interface AdminLayoutProps {
  user: any;
  onLogout: () => void;
}

const AdminLayout = ({ user, onLogout }: AdminLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      localStorage.removeItem('token');
      onLogout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const menuItems = [
    { icon: FiHome, label: 'Dashboard', path: '/admin' },
    { icon: FiFileText, label: 'Postingan', path: '/admin/posts' },
    { icon: FiUsers, label: 'Guru', path: '/admin/guru' },
    { icon: FiBookOpen, label: 'Fasilitas', path: '/admin/facilities' },
    { icon: FiImage, label: 'Galeri', path: '/admin/galleries' },
    { icon: FiSettings, label: 'Pengaturan', path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
<div className="fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200 backdrop-blur supports-[backdrop-filter]:bg-white/80">
  <div className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl">

    {/* LEFT */}
    <div className="flex items-center gap-3">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="p-2 text-gray-600 rounded-lg lg:hidden hover:bg-gray-100"
      >
        <FiMenu size={22} />
      </button>

      <div className="flex items-center gap-3">
        <div className="hidden leading-tight sm:block">
          <h1 className="text-sm font-semibold text-gray-800">
            Admin Panel
          </h1>
          <p className="text-xs text-gray-500">
            SD Negeri 3 Tubanan
          </p>
        </div>
      </div>
    </div>

   {/* RIGHT */}
    <div className="flex items-center gap-3">

      <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
        <div className="text-right">
          <span className="inline-block px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded-full capitalize">
            {user?.role}
          </span>
        </div>
      </div>

      <Link
        to="/"
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 transition rounded-lg hover:bg-gray-100 hover:text-gray-800"
      >
        <span className="hidden sm:inline">Kembali Website</span>
        <FiLogOut size={16} />
      </Link>


    </div>
  </div>
</div>

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 bottom-0 w-64 bg-white shadow-lg transform transition-transform duration-300 z-20 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="min-h-screen pt-16 lg:pl-64">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
