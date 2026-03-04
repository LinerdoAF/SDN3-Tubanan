import { useEffect, useState } from 'react';
import { teachersAPI } from '../services/api';
import type { Teacher } from '../types';
import { FiUser } from 'react-icons/fi';

const TeachersPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const response = await teachersAPI.getAll();
      setTeachers(response.data);
    } catch (error) {
      console.error('Error loading teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Guru & Tenaga Kependidikan</h1>
          <p className="text-xl text-primary-100">
            Tim pengajar profesional dan berdedikasi
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="aspect-w-3 aspect-h-4 bg-gray-100">
                  {teacher.photo ? (
                    <img
                      src={`/storage/${teacher.photo}`}
                      alt={teacher.name}
                      className="w-full h-64 object-cover"
                    />
                  ) : (
                    <div className="w-full h-64 flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                      <FiUser size={64} className="text-primary-500" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {teacher.name}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-2">
                    {teacher.position}
                  </p>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>NIP: {teacher.nip}</p>
                    <p>Pendidikan: {teacher.education}</p>
                  </div>
                  {teacher.description && (
                    <p className="mt-4 text-sm text-gray-700 line-clamp-3">
                      {teacher.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {teachers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">Belum ada data guru yang ditampilkan.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TeachersPage;
