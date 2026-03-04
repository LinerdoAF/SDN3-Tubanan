import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                SD
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">SD Negeri 3 Tubanan</h3>
                <p className="text-sm text-gray-400">Sekolah Dasar Negeri</p>
              </div>
            </div>
            <p className="text-sm mb-4">
              SD Negeri 3 Tubanan berkomitmen memberikan pendidikan berkualitas untuk membentuk 
              generasi yang cerdas, terampil, dan berakhlak mulia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Menu Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Beranda</Link></li>
              <li><Link to="/profil" className="hover:text-primary-400 transition-colors">Profil Sekolah</Link></li>
              <li><Link to="/guru" className="hover:text-primary-400 transition-colors">Guru & Tenaga Kependidikan</Link></li>
              <li><Link to="/prestasi" className="hover:text-primary-400 transition-colors">Prestasi</Link></li>
              <li><Link to="/berita" className="hover:text-primary-400 transition-colors">Berita</Link></li>
              <li><Link to="/galeri" className="hover:text-primary-400 transition-colors">Galeri</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Kontak Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>Jl. Pendidikan No. 123, Tubanan, Kembang, Jepara, Jawa Tengah</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone />
                <span>(0291) 123456</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail />
                <span>info@sdn3tubanan.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} SD Negeri 3 Tubanan. All rights reserved.</p>
          <p className="mt-2 text-gray-500">
            Dibuat dengan ❤️ untuk pendidikan Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
