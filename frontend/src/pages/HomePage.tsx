import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiAward, FiBookOpen, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { postsAPI, achievementsAPI, settingsAPI } from '../services/api';
import type { Post, Achievement } from '../types';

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

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [settings, setSettings] = useState<any | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Load API data
  useEffect(() => {
  const loadData = async () => {
    try {
      const [postsRes, achievementsRes, settingsRes] = await Promise.all([
        postsAPI.getAll(),
        achievementsAPI.getAll(),
        settingsAPI.get(),
      ]);

      const postsData = Array.isArray(postsRes.data)
        ? postsRes.data
        : postsRes.data.data;

      setPosts(postsData || []);


      setAchievements(achievementsRes.data?.slice(0, 3) || []);
      setSettings(settingsRes.data);

      console.log("POSTS:", postsRes.data);
      console.log("SETTINGS:", settingsRes.data);

    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  loadData();
}, []);


  if (!settings) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  const stats = [
    { icon: FiUsers, label: 'Siswa Aktif', value: '450+' },
    { icon: FiBookOpen, label: 'Guru Profesional', value: '24' },
    { icon: FiAward, label: 'Prestasi', value: achievements.length + '+' },
    { icon: FiTrendingUp, label: 'Akreditasi', value: 'A' },
  ];

  return (
    <div>

     {/* HERO  */}
    <section className="relative h-[700px] overflow-hidden text-white">

      {/* Background Slides */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}

        {/* Soft Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">
        <div className="max-w-4xl">

          {/* Title */}
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            {slides[currentSlide].title}
          </h1>

          {/* Subtitle */}
          <p className="mb-10 text-lg text-gray-200 md:text-2xl">
            {slides[currentSlide].subtitle}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/profil"
              className="px-10 py-4 font-semibold text-white transition-all duration-300 rounded-lg bg-primary-600 hover:bg-primary-400"
            >
              Tentang Kami
            </Link>

            <Link
              to="/berita"
              className="px-10 py-4 font-semibold text-white transition-all duration-300 border rounded-lg border-white/40 hover:bg-white/10"
            >
              Berita Terbaru
            </Link>
          </div>

          {/* Indicator Simple */}
          <div className="flex justify-center mt-12 space-x-2">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-white"
                    : "bg-white/40"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>

      {/* KEPALA */}
      <section className="py-20 bg-gray-50">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="p-10 bg-white shadow-xl rounded-3xl">
            <div className="grid items-center gap-12 md:grid-cols-2">

              {/* FOTO */}
              <div className="flex justify-center">
                {settings?.foto_kepala_sekolah && (
                  <div className="relative">
                    <img
                      src={`http://127.0.0.1:8000/storage/${settings?.foto_kepala_sekolah?.trim()}?t=${Date.now()}`}
                      alt={settings?.kepala_sekolah_nama}
                      className="object-cover w-64 h-64 border-4 shadow-2xl rounded-2xl border-primary-100"
                    />


                    <div className="absolute w-56 px-6 py-3 text-center text-white -translate-x-1/2 shadow-lg left-1/2 -bottom-6 bg-primary-600 rounded-xl">
                      <p className="text-sm font-semibold truncate">
                        {settings.kepala_sekolah_nama}
                      </p>
                      <p className="mt-1 text-xs opacity-80">
                        Kepala Sekolah
                      </p>
                    </div>

                  </div>
                )}
              </div>

              {/* TEXT */}
              <div>
                <h2 className="mb-4 text-4xl font-bold text-gray-800">
                  Sambutan Kepala Sekolah
                </h2>

              <div className="relative overflow-hidden max-h-40">
                <div className="text-lg leading-relaxed text-gray-600">
                  <p className="font-semibold text-gray-700">
                    Assalamu'alaikum Wr. Wb.
                  </p>
                  <p className="whitespace-pre-line">
                    {settings.sambutan}
                  </p>
                </div>
                {/* Fade Blur Effect */}
                <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
              </div>


                <Link
                  to="/profil"
                  className="inline-block px-8 py-3 mt-8 font-semibold text-white transition-all duration-300 rounded-xl bg-primary-600 hover:bg-primary-700 hover:shadow-lg"
                >
                  Selengkapnya
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

     {/* Stats Section */}
      <section className="py-5 bg-primary-600">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 text-center transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3 text-white rounded-full bg-primary-600">
                  <stat.icon size={24} />
                </div>
                <h3 className="mb-1 text-3xl font-bold text-gray-800">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BERITA TERBARU */}
        <section className="relative py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="px-6 mx-auto max-w-7xl">

            {/* Heading */}
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
                Berita & Artikel Terbaru
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-600">
                Informasi terbaru seputar kegiatan, prestasi, dan perkembangan sekolah kami.
              </p>
              <div className="w-24 h-1 mx-auto mt-6 rounded-full bg-primary-600"></div>
            </div>

            {/* Wrapper */}
            <div className="relative">

            {/* Button kanan kiri */}
             <div>
              {/* Tombol Kiri */}
              <button
                onClick={() => {
                  document.getElementById("post-slider")?.scrollBy({
                    left: -500,
                    behavior: "smooth",
                  });
                }}
                className="
                  hidden md:flex
                  absolute -left-14 top-1/2 -translate-y-1/2 z-30
                  w-12 h-12
                  items-center justify-center
                  rounded-full
                  bg-primary-600 backdrop-blur-md
                  border border-white/40
                  shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                  hover:scale-110 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                  transition-all duration-300
                "
              >
                <svg
                  className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Tombol Kanan */}
                <button
                  onClick={() => {
                    document.getElementById("post-slider")?.scrollBy({
                      left: 500,
                      behavior: "smooth",
                    });
                  }}
                  className="
                    hidden md:flex
                    absolute -right-14 top-1/2 -translate-y-1/2 z-30
                    w-12 h-12
                    items-center justify-center
                    rounded-full
                    bg-primary-600 backdrop-blur-md
                    border border-white/40
                    shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                    hover:scale-110 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)]
                    transition-all duration-300
                  "
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              {/* Slider */}
             </div>

              <div
                id="post-slider"
                className="flex gap-8 px-12 overflow-x-auto scroll-smooth no-scrollbar"
              >
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/berita/${post.slug}`}
                    className="flex-shrink-0 w-full md:w-[32%]"
                  >
                    <div className="flex flex-col h-[520px] overflow-hidden transition-all duration-500 bg-white border shadow-sm rounded-2xl">

                      {/* Image */}
                     <div className="relative overflow-hidden aspect-[4/3]">
                         {/* CATEGORY BADGE */}
                        {post.category && (
                          <span className="absolute z-10 px-4 py-1 text-xs font-semibold text-white rounded-full top-4 left-4 bg-primary-600">
                            {post.category.name}
                          </span>
                        )}
                        <img
                          src={
                            post.image
                              ? post.image.startsWith("uploads/")
                                ? `http://127.0.0.1:8000/${post.image}`
                                : `http://127.0.0.1:8000/storage/${post.image}`
                              : "/no-image.jpg"
                          }
                          alt={post.title}
                          className="object-cover w-full h-full transition-transform duration-700 hover:scale-110"
                        />
                      
                      </div>
                      
                      {/* Content */}
                      <div className="flex flex-col flex-1 p-6">
                      
                        <h3 className="mb-3 text-xl font-semibold text-gray-900 line-clamp-2">
                          {post.title}
                        </h3>

                        <p className="flex-1 text-gray-600 line-clamp-3">
                          {post.content}
                        </p>

                        <div className="flex items-center justify-between mt-6">
                          <span className="text-sm text-gray-500">
                            SD Negeri 3 Tubanan
                          </span>

                          <span className="text-sm font-semibold text-primary-600 hover:text-primary-800">
                            Baca selengkapnya →
                          </span>
                        </div>
                      </div>

                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Button */}
            <div className="pt-10 text-center ">
              <Link
                to="/berita"
                className="inline-block px-10 py-4 font-semibold text-white transition-all duration-300 shadow-lg bg-primary-600 rounded-xl hover:bg-primary-700 hover:shadow-xl"
              >
                Lihat Semua Berita
              </Link>
            </div>

          </div>
        </section>

  {/* Prestasi */}
<section className="py-20 bg-gray-50">
  <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

    {/* Header */}
    <div className="flex flex-col items-start justify-between mb-12 md:flex-row md:items-center">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Prestasi Siswa
        </h2>
        <p className="mt-2 text-gray-600">
          Prestasi membanggakan yang diraih siswa SDN 3 Tubanan
        </p>
      </div>

      <Link
        to="/prestasi"
        className="mt-4 font-semibold transition text-primary-600 hover:text-primary-700 md:mt-0"
      >
        Lihat Semua →
      </Link>
    </div>

    {/* List Prestasi */}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

      {achievements.slice(0,6).map((achievement) => (
        <div
          key={achievement.id}
          className="p-6 transition-all duration-300 bg-white border border-gray-100 shadow-sm group rounded-xl hover:shadow-lg hover:border-primary-200"
        >

          <div className="flex items-start space-x-4">

            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 transition rounded-lg text-primary-600 bg-primary-100 group-hover:bg-primary-500 group-hover:text-white">
              <FiAward size={22} />
            </div>

            {/* Content */}
            <div className="flex-1">

              <h3 className="text-lg font-semibold leading-snug text-gray-800 transition group-hover:text-primary-600">
                {achievement.title}
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                {achievement.competition}
              </p>

              <div className="flex items-center justify-between mt-3 text-sm text-gray-500">

                <span className="font-medium text-gray-700">
                  {achievement.student_name}
                </span>

                <span>
                  {new Date(achievement.date).toLocaleDateString('id-ID')}
                </span>

              </div>

            </div>

          </div>

        </div>
      ))}

    </div>

  </div>
</section>

      {/* CTA Section */}
      <section className="py-16 text-white bg-primary-600">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold">Bergabunglah Bersama Kami</h2>
          <p className="mb-8 text-xl text-primary-100">
            Daftarkan putra-putri Anda untuk mendapatkan pendidikan terbaik
          </p>
          <Link
            to="/profil"
            className="inline-block px-8 py-3 font-semibold transition-colors bg-white rounded-lg text-primary-600 hover:bg-gray-100"
          >
            Informasi PPDB
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;


 