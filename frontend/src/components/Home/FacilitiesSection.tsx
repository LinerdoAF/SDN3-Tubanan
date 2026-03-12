import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { facilitiesAPI } from "../../services/api";

interface Facility {
  id: number;
  name: string;
  description: string;
  image?: string;
}

const FacilitiesSection = () => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFacilities = async () => {
    try {
      const res = await facilitiesAPI.getAll();
      setFacilities(res.data);
    } catch (error) {
      console.error("Gagal mengambil fasilitas", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  if (loading) return null;

  return (
    <section className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Fasilitas Sekolah
          </h2>

          <p className="max-w-2xl mx-auto mt-3 text-gray-600">
            Berbagai fasilitas yang mendukung kegiatan belajar mengajar
            di SD Negeri 3 Tubanan.
          </p>

          <div className="w-24 h-1 mx-auto mt-6 rounded-full bg-primary-600"></div>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {facilities.slice(0,6).map((facility) => (
            <div
              key={facility.id}
              className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-2xl hover:shadow-2xl"
            >

              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">

                {facility.image && (
                  <img
                    src={`http://localhost:8000/storage/${facility.image}`}
                    alt={facility.name}
                    className="object-cover w-full h-full transition-transform duration-700 hover:scale-110"
                  />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                {/* TITLE ON IMAGE */}
                <h3 className="absolute text-xl font-semibold text-white bottom-4 left-4">
                  {facility.name}
                </h3>

              </div>

              {/* CONTENT */}
              <div className="p-6">

                <p className="mb-4 text-sm leading-relaxed text-gray-600">
                  {facility.description.substring(0, 120)}...
                </p>

                <Link
                  to={`/fasilitas/${facility.id}`}
                  className="inline-block font-semibold transition text-primary-600 hover:text-primary-800"
                >
                  Lihat Selengkapnya →
                </Link>

              </div>

            </div>
          ))}

        </div>

        {/* BUTTON SEMUA FASILITAS */}
        <div className="mt-12 text-center">
          <Link
            to="/fasilitas"
            className="inline-block px-10 py-4 font-semibold text-white transition-all duration-300 shadow-lg bg-primary-600 rounded-xl hover:bg-primary-700 hover:shadow-xl"
          >
            Lihat Semua Fasilitas
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FacilitiesSection;