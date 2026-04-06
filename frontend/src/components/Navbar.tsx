import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [showPPDB, setShowPPDB] = useState(false); // 🔥 STATE PPDB

  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  const navItems = [
    { name: "Beranda", path: "/" },
    { name: "Profil", path: "/profil" },
    { name: "Guru", path: "/guru" },
    { name: "Berita", path: "/berita" },
    { name: "Fasilitas", path: "/fasilitas" },
    { name: "Galeri", path: "/galeri" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setIsTop(false);
      else setIsTop(true);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isTop
            ? "bg-transparent"
            : "bg-white/70 backdrop-blur-lg shadow-md"
        }`}
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <Link to="/" className="flex items-center space-x-3">
             
              <div>
                <h1
                  className={`text-xl font-bold transition-colors duration-300 ${
                    isTop ? "text-white" : "text-gray-800"
                  }`}
                >
                  SD Negeri 3 Tubanan
                </h1>
                <p
                  className={`text-xs transition-colors duration-300 ${
                    isTop ? "text-white/80" : "text-gray-600"
                  }`}
                >
                  Jepara, Jawa Tengah
                </p>
              </div>
            </Link>

            {/* DESKTOP MENU */}
            <div className="items-center hidden space-x-2 md:flex">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      isTop ? "text-white" : "text-gray-700"
                    }`}
                  >
                    <span className="relative inline-block">
                      {item.name}

                      <span
                        className={`absolute left-0 -bottom-1 h-[1.5px] w-full bg-current transform transition-transform duration-500 ease-out origin-center ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      ></span>
                    </span>
                  </Link>
                );
              })}

              {/* 🔥 BUTTON PPDB */}
              <button
                onClick={() => setShowPPDB(true)}
                className="px-4 py-2 ml-3 text-sm font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                PPDB
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`transition-colors duration-300 ${
                  isTop ? "text-white" : "text-gray-700"
                }`}
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="bg-white border-t md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-primary-600 bg-primary-100"
                        : "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              {/* 🔥 PPDB MOBILE */}
              <button
                onClick={() => {
                  setShowPPDB(true);
                  setIsOpen(false);
                }}
                className="w-full px-3 py-2 mt-2 text-sm font-semibold text-white bg-blue-600 rounded-md"
              >
                PPDB
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* 🔥 MODAL PPDB */}
      {showPPDB && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60">
          <div className="relative w-[90%] max-w-2xl bg-white rounded-lg shadow-lg">
            
            <button
              onClick={() => setShowPPDB(false)}
              className="absolute text-xl text-gray-600 top-3 right-3 hover:text-black"
            >
              ✕
            </button>

            {/* IMAGE */}
            <img
              src="/brosur.png"
              alt="Brosur PPDB"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;