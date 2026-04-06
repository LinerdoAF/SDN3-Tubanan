import { FiAward, FiBookOpen, FiUsers, FiTrendingUp } from "react-icons/fi";
import { useEffect, useState } from "react";
import axios from "axios";

// 🔥 HOOK ANIMASI ANGKA
const useCounter = (end: number, duration = 1500) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    if (end === 0) {
      setCount(0);
      return;
    }

    const increment = Math.ceil(end / (duration / 16));

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return count;
};

const StatsSection = () => {
  const [statsData, setStatsData] = useState({
    total_students: 0,
    total_teachers: 0,
    total_prestasi: 0,
    akreditasi: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/settings")
      .then((res) => {
        setStatsData({
          total_students: res.data.total_students || 0,
          total_teachers: res.data.total_teachers || 0,
          total_prestasi: res.data.total_prestasi || 0,
          akreditasi: res.data.akreditasi || "-",
        });
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // 🔥 ANIMASI
  const students = useCounter(statsData.total_students);
  const teachers = useCounter(statsData.total_teachers);
  const prestasi = useCounter(statsData.total_prestasi);

  if (loading) {
    return (
      <div className="py-10 text-center">
        <p className="text-gray-500">Loading statistik...</p>
      </div>
    );
  }

  const stats = [
    {
      icon: FiUsers,
      label: "Siswa Aktif",
      value: students + "+",
    },
    {
      icon: FiBookOpen,
      label: "Guru Profesional",
      value: teachers,
    },
    {
      icon: FiAward,
      label: "Prestasi",
      value: prestasi + "+",
    },
    {
      icon: FiTrendingUp,
      label: "Akreditasi",
      value: statsData.akreditasi,
    },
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