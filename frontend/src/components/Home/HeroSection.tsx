import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/img/home_section1.svg",
    title: "Selamat Datang di SD Negeri 3 Tubanan",
    subtitle: "Membentuk Generasi Cerdas, Terampil, dan Berakhlak Mulia",
  },
  {
    image: "/img/home_section2.svg",
    title: "Lingkungan Belajar yang Nyaman",
    subtitle: "Fasilitas Lengkap dan Guru Profesional",
  },
  {
    image: "/img/home_section3.svg",
    title: "Prestasi dan Kreativitas Siswa",
    subtitle: "Mendorong Potensi untuk Masa Depan Gemilang",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[700px] overflow-hidden text-white">

      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}

        <div className="absolute inset-0 bg-black/55"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">
        <div className="max-w-4xl">

          <h1 className="mb-6 text-4xl font-bold md:text-6xl">
            {slides[currentSlide].title}
          </h1>

          <p className="mb-10 text-lg text-gray-200 md:text-2xl">
            {slides[currentSlide].subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/profil"
              className="px-10 py-4 font-semibold text-white rounded-lg bg-primary-600 hover:bg-primary-400"
            >
              Tentang Kami
            </Link>

            <Link
              to="/berita"
              className="px-10 py-4 font-semibold text-white border rounded-lg border-white/40 hover:bg-white/10"
            >
              Berita Terbaru
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
};

export default HeroSection;