import { Link } from "react-router-dom";

const PrincipalSection = ({ settings }: any) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="p-10 bg-white shadow-xl rounded-3xl">
          <div className="grid items-center gap-12 md:grid-cols-2">

            <div className="flex justify-center">
              {settings?.foto_kepala_sekolah && (
                <div className="relative">

                  <img
                    src={`http://127.0.0.1:8000/storage/${settings?.foto_kepala_sekolah}`}
                    alt={settings?.kepala_sekolah_nama}
                    className="object-cover w-64 h-64 border-4 shadow-2xl rounded-2xl border-primary-100"
                  />

                  <div className="absolute w-56 px-6 py-3 text-center text-white -translate-x-1/2 shadow-lg left-1/2 -bottom-6 bg-primary-600 rounded-xl">
                    <p className="text-sm font-semibold truncate">
                      {settings.kepala_sekolah_nama}
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      Kepala Sekolah
                    </p>
                  </div>

                </div>
              )}
            </div>

            <div>
              <h2 className="mb-4 text-4xl font-bold text-gray-800">
                Sambutan Kepala Sekolah
              </h2>

              <div className="relative overflow-hidden max-h-40">
                <div className="text-lg leading-relaxed text-gray-600">

                  <p className="font-semibold text-gray-700">
                    Assalamu'alaikum Wr. Wb.
                  </p>

                  <p className="whitespace-pre-line">
                    {settings.sambutan}
                  </p>

                </div>

                <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
              </div>

              <Link
                to="/profil"
                className="inline-block px-8 py-3 mt-8 font-semibold text-white rounded-xl bg-primary-600 hover:bg-primary-700"
              >
                Selengkapnya
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalSection;