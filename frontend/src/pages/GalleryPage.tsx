import { useEffect, useState } from "react";
import { galleriesAPI } from "../services/api";

interface Gallery {
  id: number;
  title?: string;
  image: string;
}

const GalleryPage = () => {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const res = await galleriesAPI.getAll();
      setGalleries(res.data || []);
    } catch (error) {
      console.error("Error load galeri:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* HERO */}
      <section className="text-center text-white py-28 bg-primary-600">
        <h1 className="mb-4 text-4xl font-bold">Galeri Sekolah</h1>
        <p className="max-w-2xl mx-auto text-white/80">
          Dokumentasi kegiatan dan momen berharga di SD Negeri 3 Tubanan.
        </p>
      </section>

      {/* GRID */}
      <div className="px-4 py-16 mx-auto max-w-7xl">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {galleries.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden cursor-pointer rounded-xl group"
              onClick={() =>
                setSelectedImage(
                  `http://localhost:8000/storage/${item.image}`
                )
              }
            >
              <img
                src={`http://localhost:8000/storage/${item.image}`}
                className="object-cover w-full h-56 transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 flex items-center justify-center transition opacity-0 bg-black/30 group-hover:opacity-100">
                <span className="text-sm text-white">Lihat</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default GalleryPage;