import { useEffect, useState } from "react";
import { settingsAPI } from "../services/api";
import { FiTarget, FiCheckCircle } from "react-icons/fi";
import type { SchoolSetting } from "../services/api";

const ProfilePage = () => {
  const [settings, setSettings] = useState<SchoolSetting | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await settingsAPI.get();
      if (response.data) {
        setSettings(response.data);
      }
    } catch (error) {
      console.error("Error loading settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const missionPoints =
    settings?.misi?.split("\n").filter((m) => m.trim()) ?? [];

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
          <h1 className="text-4xl font-bold">Profil Sekolah</h1>
          <p className="mt-2 text-slate-200">
            Mengenal lebih dekat SD Negeri 3 Tubanan
          </p>
        </div>
      

     {/* SAMBUTAN */}
      <div className="py-10">
         <div className="px-4 mx-auto max-w-7xl">
    <div className="p-10 bg-white shadow-2xl rounded-3xl">

      <div className="grid items-center gap-12 md:grid-cols-3">

        {/* FOTO */}
        <div className="flex justify-center">
          <div className="text-center">
            <img
              src={
                settings?.foto_kepala_sekolah
                  ? `http://localhost:8000/storage/${settings.foto_kepala_sekolah.trim()}?t=${Date.now()}`
                  : "/images/default-user.png"
              }
              alt={settings?.kepala_sekolah_nama || "Kepala Sekolah"}
              className="object-cover mx-auto rounded-full shadow-xl w-60 h-60"
            />

            <div className=" bg-primary-500 rounded-xl">
              <div className="mt-5">
              <h3 className="p-3 text-xl font-bold text-white">
                {settings?.kepala_sekolah_nama || "Nama Kepala Sekolah"}
              </h3>

              <p className="pb-3 text-sm text-gray-300 ">
                Kepala SD Negeri 3 Tubanan
              </p>
            </div>
            </div>
          </div>
        </div>

        {/* TEKS SAMBUTAN - 2/3 */}
        <div className="md:col-span-2">
          <h2 className="mb-6 text-3xl font-bold text-gray-800">
            Sambutan Kepala Sekolah
          </h2>

          <div className="space-y-4 leading-relaxed text-gray-700">
            <p className="font-semibold">
              Assalamu'alaikum Wr. Wb.
            </p>

            {settings?.sambutan
              ?.split("\n")
              .filter((p) => p.trim())
              .map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            <p className="font-semibold">
              Wassalamu'alaikum Wr. Wb.
            </p>
          </div>
        </div>

      </div>
    </div>
  </div>

      </div>
 
</section>

      {/* VISI */}
      <section className="py-16 bg-white">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-white rounded-full bg-primary-500">
            <FiTarget size={30} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Visi</h2>

          <p className="max-w-3xl p-8 mx-auto mt-6 text-xl text-gray-700 shadow-md bg-gray-50 rounded-2xl">
            "{settings?.visi ?? "Visi belum diisi"}"
          </p>
        </div>
      </section>

      {/* MISI */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto text-center max-w-7xl">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-white bg-green-500 rounded-full">
            <FiCheckCircle size={30} />
          </div>

          <h2 className="text-3xl font-bold text-gray-800">Misi</h2>

          <div className="max-w-3xl mx-auto mt-8 space-y-4">
            {missionPoints.length > 0 ? (
              missionPoints.map((mission, index) => (
                <div
                  key={index}
                  className="flex items-start p-6 space-x-4 bg-white shadow-md rounded-2xl"
                >
                  <div className="flex items-center justify-center w-8 h-8 font-bold text-green-600 bg-green-100 rounded-full">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">
                    {mission.replace(/^\d+\.\s*/, "")}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Misi belum diisi</p>
            )}
          </div>
        </div>
      </section>

      {/* IDENTITAS */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl">
          <div className="overflow-hidden shadow-2xl rounded-3xl">
            <div className="grid lg:grid-cols-2">

              {/* DATA */}
              <div className="p-10">
                <h3 className="mb-8 text-2xl font-semibold text-gray-800">
                  Informasi Umum Sekolah
                </h3>

                <div className="space-y-6">
                  {[
                    { label: "NPSN", value: settings?.npsn },
                    { label: "Status", value: settings?.status },
                    { label: "Akreditasi", value: settings?.akreditasi },
                    { label: "Tahun Berdiri", value: settings?.tahun_berdiri },
                    { label: "Alamat", value: settings?.alamat },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between pb-4 border-b border-gray-100"
                    >
                      <span className="font-semibold text-gray-800">
                        {item.label}
                      </span>
                      <span className="text-gray-500">
                        {item.value || "-"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* MAP */}
              <div className="p-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.4659440803466!2d110.7646533750397!3d-6.462501293529087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e713cdbcaf3c861%3A0x37c482a443ec0889!2sSD%20N%2003%20Tubanan!5e0!3m2!1sid!2sid!4v1770876511417!5m2!1sid!2sid"
                  className="w-full min-h-[450px] rounded-2xl"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
