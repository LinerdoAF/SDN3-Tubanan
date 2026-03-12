import { Link } from "react-router-dom";
import { FiAward } from "react-icons/fi";
import type { Achievement } from "../../types";

interface AchievementsSectionProps {
  achievements: Achievement[];
}

const AchievementsSection = ({ achievements }: AchievementsSectionProps) => {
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
            to="/prestasi"
            className="mt-4 font-semibold transition text-primary-600 hover:text-primary-700 md:mt-0"
          >
            Lihat Semua →
          </Link>

        </div>

        {/* List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {achievements
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 3)
            .map((achievement) => (

            <div
              key={achievement.id}
              className="p-6 transition-all duration-300 bg-white border shadow-lg rounded-xl border-primary-200"
            >

              <div className="flex items-start space-x-4">

                <div className="flex items-center justify-center w-12 h-12 text-white rounded-lg bg-primary-500">
                  <FiAward size={22} />
                </div>

                <div className="flex-1">

                  <h3 className="text-lg font-semibold text-primary-600">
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
                      {new Date(achievement.date).toLocaleDateString("id-ID")}
                    </span>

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