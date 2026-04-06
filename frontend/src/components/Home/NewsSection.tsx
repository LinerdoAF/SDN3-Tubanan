import { Link } from "react-router-dom";
import type { Post } from "../../types";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface NewsSectionProps {
  posts: Post[];
}

const NewsSection = ({ posts }: NewsSectionProps) => {

  const scrollLeft = () => {
    document.getElementById("post-slider")?.scrollBy({
      left: -500,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    document.getElementById("post-slider")?.scrollBy({
      left: 500,
      behavior: "smooth",
    });
  };

  return (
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


        <div className="relative">

          {/* Button kiri */}
          <button
            onClick={scrollLeft}
            className="absolute z-30 items-center justify-center hidden w-12 h-12 text-white -translate-y-1/2 rounded-full md:flex -left-14 top-1/2 bg-primary-600"
          >
              <FiChevronLeft size={24} />
          </button>

          {/* Button kanan */}
          <button
            onClick={scrollRight}
            className="absolute z-30 items-center justify-center hidden w-12 h-12 text-white -translate-y-1/2 rounded-full md:flex -right-14 top-1/2 bg-primary-600"
          >
            <FiChevronRight size={24} />
          </button>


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

                <div className="flex flex-col h-[520px] overflow-hidden bg-white border shadow-sm rounded-2xl">

                  {/* Image */}
                  <div className="relative overflow-hidden aspect-[4/3]">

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
                      className="object-cover w-full h-full"
                    />

                  </div>


                  <div className="flex flex-col flex-1 p-6">

                    <h3 className="mb-2 text-xl font-semibold text-gray-900 line-clamp-2">
                      {post.title}
                    </h3>

                    {/* 🔥 FIX FINAL: pakai event_date */}
                    <p className="mb-3 text-sm text-gray-500">
                      {post.event_date
                        ? new Date(post.event_date).toLocaleDateString("id-ID")
                        : ""}
                    </p>

                    <p className="flex-1 text-gray-600 line-clamp-3">
                      {post.content}
                    </p>

                    <div className="flex items-center justify-between mt-6">
                      <span className="text-sm text-gray-500">
                        SD Negeri 3 Tubanan
                      </span>

                      <span className="text-sm font-semibold text-primary-600">
                        Baca selengkapnya →
                      </span>
                    </div>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>


        <div className="pt-10 text-center">
          <Link
            to="/berita"
            className="inline-block px-10 py-4 font-semibold text-white bg-primary-600 rounded-xl"
          >
            Lihat Semua Berita
          </Link>
        </div>

      </div>

    </section>
  );
};

export default NewsSection;