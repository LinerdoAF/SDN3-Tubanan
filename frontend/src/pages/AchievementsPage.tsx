// AchievementsPage.tsx
import { useEffect, useState } from 'react';
import { achievementsAPI } from '../services/api';
import type { Achievement } from '../types';
import { FiAward, FiCalendar } from 'react-icons/fi';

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
      console.error('Error loading achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Prestasi</h1>
          <p className="text-xl text-primary-100">Capaian dan penghargaan siswa</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                {achievement.image && (
                  <img src={`/storage/${achievement.image}`} alt={achievement.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <FiAward className="text-yellow-500" size={24} />
                    {achievement.category && (
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                        {achievement.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{achievement.title}</h3>
                  <p className="text-gray-700 mb-4">{achievement.description}</p>
                  <div className="flex items-center text-sm text-gray-600">
                    <FiCalendar className="mr-2" />
                    {new Date(achievement.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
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
