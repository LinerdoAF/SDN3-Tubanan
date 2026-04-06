import { useEffect, useState } from "react";
import { teachersAPI, settingsAPI } from "../services/api";
import type { Teacher } from "../types";
import { FiUser } from "react-icons/fi";

const TeachersPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [teachersRes, settingsRes] = await Promise.all([
        teachersAPI.getAll(),
        settingsAPI.get(),
      ]);

      setTeachers(teachersRes.data);
      setSettings(settingsRes.data);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
          <p className="text-gray-500">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <section className="text-white py-28 bg-gradient-to-r from-blue-600 to-indigo-500">
        <div className="max-w-6xl px-4 mx-auto text-center">
          <h1 className="mb-2 text-3xl font-bold md:text-4xl">
            Guru & Tenaga Pengajar
          </h1>
          <p className="text-blue-100">
            Tim profesional yang mendidik generasi masa depan
          </p>
        </div>
      </section>

      {/* KEPALA SEKOLAH (SAMA PERSIS STYLE GURU) */}
      {settings && (
        <section className="py-14">
          <div className="max-w-6xl px-4 mx-auto">
            <div className="flex justify-center">
              <div className="transition duration-300 bg-white shadow-sm rounded-xl hover:shadow-lg group">
                <div className="overflow-hidden rounded-t-xl">
                  {settings?.foto_kepala_sekolah ? (
                    <img
                      src={`http://127.0.0.1:8000/storage/${settings.foto_kepala_sekolah}`}
                      alt={settings.kepala_sekolah_nama}
                      className="object-cover w-full h-48 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-48 bg-gray-100">
                      <FiUser size={50} className="text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="p-3 text-center">
                  <h3 className="text-sm font-semibold text-gray-800 md:text-base">
                    {settings.kepala_sekolah_nama}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Kepala Sekolah
                  </p>
                </div>
              </div>
            </div>

            {/* GARIS */}
            <div className="w-24 h-1 mx-auto mt-8 bg-blue-500 rounded-full"></div>
          </div>
        </section>
      )}

      {/* GRID GURU */}
      <section className="py-14">
        <div className="max-w-6xl px-4 mx-auto">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="transition duration-300 bg-white shadow-sm rounded-xl hover:shadow-lg group"
              >
                <div className="overflow-hidden rounded-t-xl">
                  {teacher.image ? (
                    <img
                      src={`http://127.0.0.1:8000/storage/${teacher.image}`}
                      alt={teacher.nama}
                      className="object-cover w-full h-48 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-48 bg-gray-100">
                      <FiUser size={50} className="text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="p-3 text-center">
                  <h3 className="text-sm font-semibold text-gray-800 md:text-base">
                    {teacher.nama}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {teachers.length === 0 && (
            <div className="py-10 text-center">
              <p className="text-gray-500">
                Belum ada data guru yang ditampilkan.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TeachersPage;