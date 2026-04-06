import { useEffect, useState } from "react";
import { facilitiesAPI } from "../services/api";

interface Facility {
  id: number;
  name: string;
  description?: string;
  image?: string;
}

const FacilitiesPage = () => {
  const [facilities, setFacilities] = useState<Facility[]>([]);

  const loadFacilities = async () => {
    try {
      const res = await facilitiesAPI.getAll();
      setFacilities(res.data || []);
    } catch (error) {
      console.error("Error load fasilitas:", error);
    }
  };

  useEffect(() => {
    loadFacilities();
  }, []);

 return (
  <div className="min-h-screen bg-gray-50">
    
    {/* HERO SECTION */}
    <section className="px-4 text-white py-28 bg-primary-600">
      <div className="mx-auto text-center max-w-7xl">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Fasilitas Sekolah
        </h1>
        <p className="max-w-2xl mx-auto text-white/80">
          Kami menyediakan berbagai fasilitas terbaik untuk mendukung proses
          belajar mengajar yang nyaman, modern, dan berkualitas.
        </p>
      </div>
    </section>

    {/* CONTENT */}
    <div className="px-4 py-16 mx-auto max-w-7xl">

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden transition-all duration-300 bg-white shadow-sm group rounded-2xl hover:shadow-xl"
          >
            
            {/* IMAGE */}
            <div className="overflow-hidden">
              {item.image && (
                <img
                  src={`http://localhost:8000/storage/${item.image}`}
                  className="object-cover w-full transition-transform duration-500 h-52 group-hover:scale-110"
                />
              )}
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="mb-2 text-lg font-semibold text-gray-800 transition-colors">
                {item.name}
              </h3>

              <p className="text-sm leading-relaxed text-gray-600 line-clamp-3">
                {item.description || "Tidak ada deskripsi"}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  </div>
);
}
export default FacilitiesPage;