import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { postsAPI } from "../services/api";
import type { Post } from "../types";

export const NewsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

useEffect(() => {
  const fetchPosts = async () => {
    try {
      const res = await postsAPI.getAll();
      const data = res.data.data || res.data;
      setPosts(data);

      // Ambil category unik
      const uniqueCategories = [
        "Semua",
        ...Array.from(
          new Set(
            data
              .filter((p: Post) => p.category?.name)
              .map((p: Post) => p.category!.name)
          )
        ),
      ];

      setCategories(uniqueCategories);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchPosts();
}, []);

const filteredPosts = posts.filter((post) => {
  const matchSearch = post.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchCategory =
    selectedCategory === "Semua" ||
    post.category?.name === selectedCategory;

  return matchSearch && matchCategory;
});

useEffect(() => {
  setCurrentPage(1);
}, [search, selectedCategory]);

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth", 
  });
}, [currentPage]);

const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

const indexOfLastPost = currentPage * postsPerPage;
const indexOfFirstPost = indexOfLastPost - postsPerPage;

const currentPosts = filteredPosts.slice(
  indexOfFirstPost,
  indexOfLastPost
);

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero */}
      <section className="text-white py-28 bg-gradient-to-r from-primary-600 to-primary-400">
        <div className="px-4 mx-auto max-w-7xl">
          <h1 className="text-4xl font-bold">Berita Sekolah</h1>
          <p className="mt-2 text-white/90">
            Informasi terbaru kegiatan dan prestasi SD Negeri 3 Tubanan
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="grid gap-6 px-4 mx-auto max-w-7xl lg:grid-cols-4">
          
          {/* Sidebar */}
          <div className="space-y-8 lg:col-span-1">
            
           
            {/* Kategori */}
            <div className="p-6 shadow-md bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl">
                <h3 className="mb-4 font-semibold text-white">Kategori</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  {categories.map((cat) => (
                    <li
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer hover:text-white ${
                        selectedCategory === cat ? "text-white font-semibold" : ""
                      }`}
                    >
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>

            {/* Berita Terbaru */}
            <div className="p-6 shadow-md bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl">
              <h3 className="mb-4 font-semibold text-white">Berita Terbaru</h3>
              <div className="space-y-3 font-semibold text-white">
                {posts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    to={`/berita/${post.slug}`}
                    className="block text-sm hover:text-white/70"
                  >
                    {post.title}
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* News List */}
          <div className="space-y-8 lg:col-span-3">

             {/* Search */}
            <div className="p-6 shadow-sm bg-gradient-to-tr from-primary-600 to-primary-400 rounded-xl">
              <h3 className="mb-4 font-semibold text-white">Cari Berita</h3>
              <input
                type="text"
                placeholder="Ketik judul..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            
            {loading && (
              <p className="text-gray-500">Memuat berita...</p>
            )}

            {!loading && filteredPosts.length === 0 && (
              <p className="text-gray-500">Berita tidak ditemukan.</p>
            )}

            {!loading &&
              currentPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/berita/${post.slug}`}
                  className="block overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-lg"
                >
                  <div className="aspect-[16/9] overflow-hidden">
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

                 <div className="p-6">
                    {/* CATEGORY */}
                    {post.category && (
                      <span className="inline-block px-3 py-1 mb-3 text-xs font-medium text-white rounded-full bg-primary-600">
                        {post.category.name}
                      </span>
                    )}

                    <p className="mb-2 text-sm text-gray-500">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>

                    <h2 className="mb-3 text-xl font-bold transition hover:text-primary-600">
                      {post.title}
                    </h2>

                    <p className="text-sm text-gray-600 line-clamp-3">
                      {post.content}
                    </p>
                  </div>
                </Link>
                
              ))}
              {/* Pagination */}
{totalPages > 1 && (
  <div className="flex justify-center mt-10 space-x-3">

    {Array.from({ length: totalPages }, (_, index) => (
      <button
        key={index}
        onClick={() => setCurrentPage(index + 1)}
        className={`w-10 h-10 rounded-lg border transition
          ${
            currentPage === index + 1
              ? "bg-primary-600 text-white border-primary-600"
              : "bg-white text-gray-700 hover:bg-primary-50"
          }
        `}
      >
        {index + 1}
      </button>
    ))}

  </div>
)}
          
          </div>
        </div>
      </section>
    </div>
  );
};


// FacilitiesPage - stub implementation
export const FacilitiesPage = () => (
  <div>
    <section className="py-16 text-white bg-gradient-to-r from-primary-600 to-primary-400">
      <div className="px-4 mx-auto max-w-7xl"><h1 className="text-4xl font-bold">Fasilitas</h1></div>
    </section>
    <section className="py-16"><div className="px-4 mx-auto max-w-7xl"><p>Halaman fasilitas dalam pengembangan</p></div></section>
  </div>
);

// GalleryPage - stub implementation
export const GalleryPage = () => (
  <div>
    <section className="py-16 text-white bg-gradient-to-r from-primary-600 to-primary-400">
      <div className="px-4 mx-auto max-w-7xl"><h1 className="text-4xl font-bold">Galeri</h1></div>
    </section>
    <section className="py-16"><div className="px-4 mx-auto max-w-7xl"><p>Halaman galeri dalam pengembangan</p></div></section>
  </div>
);
