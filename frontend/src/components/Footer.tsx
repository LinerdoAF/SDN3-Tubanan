import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="text-gray-300 bg-gray-900">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4 space-x-3">
              
              <div>
                <h3 className="text-xl font-bold text-white">SD Negeri 3 Tubanan</h3>
                <p className="text-sm text-gray-400">Sekolah Dasar Negeri</p>
              </div>
            </div>
            <p className="mb-4 text-sm">
              SD Negeri 3 Tubanan berkomitmen memberikan pendidikan berkualitas untuk membentuk 
              generasi yang cerdas, terampil, dan berakhlak mulia.
            </p>
            <div className="flex space-x-4">
              {/* <a href="#" className="transition-colors hover:text-primary-400">
                <FiFacebook size={20} />
              </a> */}
              <a href="https://www.instagram.com/sdn3tubanan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="transition-colors hover:text-primary-400">
                <FiInstagram size={20} />
              </a>
              <a href="https://youtube.com/@sdn3tubanan?si=VN0zUNGAA3qivdiP" className="transition-colors hover:text-primary-400">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Menu Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="transition-colors hover:text-primary-400">Beranda</Link></li>
              <li><Link to="/profil" className="transition-colors hover:text-primary-400">Profil Sekolah</Link></li>
              <li><Link to="/guru" className="transition-colors hover:text-primary-400">Guru & Tenaga Kependidikan</Link></li>
              <li><Link to="/berita" className="transition-colors hover:text-primary-400">Berita</Link></li>
              <li><Link to="/galeri" className="transition-colors hover:text-primary-400">Galeri</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Kontak Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <FiMapPin className="flex-shrink-0 mt-1" />
                <span>Tubanan RT. 04 rw. 04, Kec. Kembang, Kab. Jepara, Prov. Jawa Tengah</span>
              </li>
              {/* <li className="flex items-center space-x-2">
                <FiPhone />
                <span>(0291) 123456</span>
              </li> */}
              <li className="flex items-center space-x-2">
                <FiMail />
                <span>info@sdn3tubanan.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 text-sm text-center border-t border-gray-800">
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
