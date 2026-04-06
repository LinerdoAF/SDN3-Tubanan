import { Link } from "react-router-dom";
import { FiAward } from "react-icons/fi";
import type { Post } from "../../types";

interface AchievementsSectionProps {
  posts: Post[];
}

const AchievementsSection = ({ posts }: AchievementsSectionProps) => {

  // 🔥 filter prestasi dari posts
  const prestasi = posts
    .filter((p: any) => p.category?.name?.toLowerCase() === "prestasi")
    .slice(0, 3);

  return (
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
            to="/berita?category=prestasi"
            className="mt-4 font-semibold transition text-primary-600 hover:text-primary-700 md:mt-0"
          >
            Lihat Semua →
          </Link>

        </div>

        {/* List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {prestasi.map((item: any) => (

            <div
              key={item.id}
              className="p-6 transition-all duration-300 bg-white border shadow-lg rounded-xl border-primary-200 hover:shadow-xl"
            >

              <div className="flex items-start space-x-4">

                <div className="flex items-center justify-center w-12 h-12 text-white rounded-lg bg-primary-500">
                  <FiAward size={22} />
                </div>

                <div className="flex-1">

                  {/* Juara */}
                  <h3 className="text-lg font-semibold text-primary-600">
                    {item.juara || "Juara -"}
                  </h3>

                  {/* 🔥 Tingkat */}
                  <p className="mt-1 text-base font-medium text-gray-600">
                    {item.tingkat || "-"}
                  </p>

                  {/* Perlombaan */}
                  <p className="mt-1 text-sm text-gray-600">
                    {item.perlombaan || "-"}
                  </p>

                  <div className="flex items-center justify-between mt-3 text-sm text-gray-500">

                    {/* Nama */}
                    <span className="font-medium text-gray-700">
                      {item.pemenang || "-"}
                    </span>

                    <Link
                      to={`/berita/${item.slug}`}
                      className="text-primary-600 hover:underline"
                    >
                      Detail →
                    </Link>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default AchievementsSection;