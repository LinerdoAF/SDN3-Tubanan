import { useEffect, useState } from "react";
import { achievementsAPI } from "../services/api";
import type { Achievement } from "../types";
import { FiAward, FiCalendar } from "react-icons/fi";

const AchievementsPage = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const response = await achievementsAPI.getAll();
      setAchievements(response.data);
    } catch (error) {
      console.error("Error loading achievements:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 rounded-full border-primary-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    <div>

      {/* HERO */}
      <section className="text-white py-28 bg-gradient-to-r from-primary-600 to-primary-400">
        <div className="px-4 mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold sm:text-4xl">Prestasi</h1>
          <p className="mt-2 text-primary-100">
            Capaian dan penghargaan siswa SD Negeri 3 Tubanan
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl">

          {achievements.length === 0 && (
            <p className="text-center text-gray-500">
              Belum ada data prestasi.
            </p>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="overflow-hidden transition bg-white shadow-md group rounded-2xl hover:shadow-xl"
              >

                {/* IMAGE */}
                {achievement.image && (
                  <div className="overflow-hidden">
                    <img
                      src={`/storage/${achievement.image}`}
                      alt={achievement.title}
                      className="object-cover w-full h-48 transition duration-300 group-hover:scale-110"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div className="p-6">

                  {/* CATEGORY */}
                  <div className="flex items-center gap-2 mb-3">
                    <FiAward className="text-yellow-500" size={20} />

                    {achievement && (
                      <span className="px-3 py-1 text-xs font-semibold rounded-full text-primary-700 bg-primary-100">
                      </span>
                    )}
                  </div>

                  {/* TITLE */}
                  <h3 className="mb-2 text-lg font-bold text-gray-800 transition group-hover:text-primary-600 line-clamp-2">
                    {achievement.title}
                  </h3>
                  {/* DATE */}
                  <div className="flex items-center text-sm text-gray-500">
                    <FiCalendar className="mr-2" />
                    {new Date(achievement.date).toLocaleDateString("id-ID", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default AchievementsPage;

