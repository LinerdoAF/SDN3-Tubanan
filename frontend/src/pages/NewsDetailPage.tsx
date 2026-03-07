import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { postsAPI } from "../services/api";
import type { Post } from "../types";
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";



const NewsDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUrl = window.location.href;
  const shareText = post?.title ?? "";

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!slug) return;

        setLoading(true);

        // DETAIL
        const detailRes = await postsAPI.getBySlug(slug);
        setPost(detailRes.data);

        // RELATED
        const allRes = await postsAPI.getAll();
        const allPosts = allRes.data.data ?? allRes.data;

        const filtered = allPosts
          .filter((p: Post) => p.slug !== slug)
          .slice(0, 5);

        setRelatedPosts(filtered);

        // scroll ke atas
        window.scrollTo({ top: 0, behavior: "smooth" });

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center">
        <p className="text-gray-500">Memuat detail berita...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-32 text-center">
        <p className="text-gray-500">Berita tidak ditemukan.</p>
      </div>
    );
  }


return (
  <div>

    {/* HERO */}
    <section className="py-20 text-white sm:py-24 bg-gradient-to-r from-primary-600 to-primary-400">
      <div className="px-4 mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold sm:text-4xl">Berita Sekolah</h1>
        <p className="mt-2 text-white/90">
          Informasi terbaru kegiatan dan prestasi SD Negeri 3 Tubanan
        </p>
      </div>
    </section>

    <div className="px-4 py-10 mx-auto max-w-7xl">

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">

        {/* ================= SIDEBAR DESKTOP ================= */}
        <div className="hidden lg:block lg:col-span-1">

          <div className="sticky p-6 text-white shadow-lg bg-gradient-to-tr from-primary-600 to-primary-400 top-24 rounded-2xl">

            <div className="pb-3 mb-6 border-b">
              <h3 className="text-lg font-semibold">SD NEGERI 3 TUBANAN</h3>
              <p className="text-sm text-white/80">Baca berita lainnya</p>
            </div>

            <div className="space-y-4">

              {relatedPosts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/berita/${item.slug}`)}
                  className="flex gap-4 p-3 transition bg-white cursor-pointer rounded-xl group hover:shadow-md hover:-translate-y-1"
                >

                  <div className="flex-shrink-0 w-20 h-20 overflow-hidden rounded-lg">
                    <img
                      src={
                        item.image
                          ? item.image.startsWith("uploads/")
                            ? `http://127.0.0.1:8000/${item.image}`
                            : `http://127.0.0.1:8000/storage/${item.image}`
                          : "/no-image.jpg"
                      }
                      alt={item.title}
                      className="object-cover w-full h-full transition group-hover:scale-110"
                    />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-primary-600">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-400">
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString("id-ID")
                        : "-"}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>

        {/* ================= DETAIL ================= */}
        <div className="lg:col-span-3">

          {post.category && (
            <span
              className={`inline-block px-3 py-1 mb-4 text-sm font-semibold rounded-full
                ${
                  post.category.slug === "prestasi"
                    ? "bg-green-100 text-green-700"
                    : post.category.slug === "pengumuman"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-blue-100 text-blue-700"
                }
              `}
            >
              {post.category.name}
            </span>
          )}

          <h1 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 text-gray-500">
            {post.created_at
              ? new Date(post.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : "-"}
          </p>

          {/* IMAGE */}
          {post.image && (
            <div className="mt-6 overflow-hidden rounded-2xl">
              <img
                src={
                  post.image.startsWith("uploads/")
                    ? `http://127.0.0.1:8000/${post.image}`
                    : `http://127.0.0.1:8000/storage/${post.image}`
                }
                alt={post.title}
                className="object-cover w-full h-[220px] sm:h-[320px] lg:h-[420px]"
              />
            </div>
          )}

         {/* CONTENT */}
<div className="max-w-3xl mt-8 prose text-gray-700 break-words sm:prose lg:prose-lg">

  {post.content.split("\n").map((paragraph, index) => (
    <p key={index} className="leading-relaxed break-words">
      {paragraph}
    </p>
  ))}

  {/* SHARE */}
  <div className="pt-6 mt-8 border-t">
    <p className="mb-4 font-semibold">Bagikan Postingan:</p>

    <div className="flex space-x-4 text-2xl">

      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          shareText + " " + currentUrl
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-500 transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          currentUrl
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 transition hover:scale-110"
      >
        <FaFacebook />
      </a>

      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-pink-500 transition hover:scale-110"
      >
        <FaInstagram />
      </a>

    </div>
  </div>

</div>
          {/* ================= BERITA LAINNYA MOBILE ================= */}
          <div className="mt-14 lg:hidden">

            <h3 className="mb-6 text-xl font-bold">
              Berita Lainnya
            </h3>

            <div className="space-y-4">

              {relatedPosts.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/berita/${item.slug}`)}
                  className="flex gap-4 p-3 transition bg-white border cursor-pointer rounded-xl hover:shadow"
                >

                  <div className="flex-shrink-0 w-20 h-20 overflow-hidden rounded-lg">
                    <img
                      src={
                        item.image
                          ? item.image.startsWith("uploads/")
                            ? `http://127.0.0.1:8000/${item.image}`
                            : `http://127.0.0.1:8000/storage/${item.image}`
                          : "/no-image.jpg"
                      }
                      alt={item.title}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-400">
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString("id-ID")
                        : "-"}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
);
}

export default NewsDetailPage;