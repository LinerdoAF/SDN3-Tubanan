import { FiAward, FiBookOpen, FiUsers, FiTrendingUp } from "react-icons/fi";

interface StatsSectionProps {
  achievementsCount: number;
}

const StatsSection = ({ achievementsCount }: StatsSectionProps) => {
  const stats = [
    { icon: FiUsers, label: "Siswa Aktif", value: "450+" },
    { icon: FiBookOpen, label: "Guru Profesional", value: "24" },
    { icon: FiAward, label: "Prestasi", value: achievementsCount + "+" },
    { icon: FiTrendingUp, label: "Akreditasi", value: "A" },
  ];

  return (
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

              <h3 className="mb-1 text-3xl font-bold text-gray-800">
                {stat.value}
              </h3>

              <p className="text-gray-600">{stat.label}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default StatsSection;