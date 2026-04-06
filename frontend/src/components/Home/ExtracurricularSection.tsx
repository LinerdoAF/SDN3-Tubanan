import {
  FiMusic,
  FiActivity,
  FiLayers,
  FiBookOpen,
  FiImage,
  FiCpu,
  FiFeather,
} from "react-icons/fi";

const extracurricular = [
  { title: "Drumband", icon: <FiMusic size={20} /> },
  { title: "Rebana", icon: <FiActivity size={20} /> },
  { title: "Pramuka", icon: <FiLayers size={20} /> },
  {
    title: "Literasi",
    desc: "Pidato, Dongeng, Cerpen, Pantun, Puisi",
    icon: <FiBookOpen size={20} />,
  },
  { title: "Menggambar", icon: <FiImage size={20} /> },
];

const cocurricular = [
  { title: "Membatik", icon: <FiFeather size={20} /> },
  { title: "Komputer", icon: <FiCpu size={20} /> },
];

const ExtracurricularSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest uppercase text-primary-600">
            Kegiatan Siswa
          </p>

          <h2 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Ekstrakurikuler & Kokurikuler
          </h2>

          <p className="max-w-2xl mx-auto mt-4 text-gray-500">
            Berbagai kegiatan untuk mengembangkan bakat, minat, dan kreativitas siswa secara optimal.
          </p>
        </div>

        {/* EKSTRAKURIKULER */}
        <div className="mb-16">
          <h3 className="mb-8 text-lg font-semibold text-center text-gray-700">
            Ekstrakurikuler
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {extracurricular.map((item, i) => (
              <div
                key={i}
                className="relative p-6 text-center transition-all duration-300 bg-white border border-gray-100 shadow-sm group rounded-2xl hover:shadow-xl hover:-translate-y-2"
              >
                {/* ICON */}
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 text-white transition rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 group-hover:scale-110">
                  {item.icon}
                </div>

                {/* TITLE */}
                <h4 className="font-semibold text-gray-800">
                  {item.title}
                </h4>

                {/* DESC */}
                {item.desc && (
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {item.desc}
                  </p>
                )}

                {/* HOVER EFFECT LINE
                <div className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-300 bg-primary-500 rounded-b-2xl group-hover:w-full"></div> */}
              </div>
            ))}
          </div>
        </div>

        {/* KOKURIKULER */}
        <div>
          <h3 className="mb-8 text-lg font-semibold text-center text-gray-700">
            Kokurikuler
          </h3>

          <div className="flex flex-wrap justify-center gap-6">
            {cocurricular.map((item, i) => (
              <div
                key={i}
                className="w-64 p-6 text-center transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-xl hover:-translate-y-2"
              >
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 text-white rounded-xl bg-gradient-to-br from-primary-500 to-primary-600">
                  {item.icon}
                </div>

                <h4 className="font-semibold text-gray-800">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExtracurricularSection;