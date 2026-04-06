import { useEffect, useState } from "react";
import axios from "axios";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    sambutan: "",
    visi: "",
    misi: "",
    npsn: "",
    status: "",
    akreditasi: "",
    tahun_berdiri: "",
    alamat: "",
    kepala_sekolah_nama: "",
    total_students: "", // ✅ TAMBAHAN
    foto_kepala_sekolah: null as File | null,
  });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/settings")
      .then((res) => {
        if (res.data) {
          setFormData({
            sambutan: res.data.sambutan || "",
            visi: res.data.visi || "",
            misi: res.data.misi || "",
            npsn: res.data.npsn || "",
            status: res.data.status || "",
            akreditasi: res.data.akreditasi || "",
            tahun_berdiri: res.data.tahun_berdiri || "",
            alamat: res.data.alamat || "",
            kepala_sekolah_nama: res.data.kepala_sekolah_nama || "",
            total_students: res.data.total_students || "", // ✅ LOAD DATA
            foto_kepala_sekolah: null,
          });
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const data = new FormData();

    data.append("sambutan", formData.sambutan);
    data.append("visi", formData.visi);
    data.append("misi", formData.misi);
    data.append("npsn", formData.npsn);
    data.append("status", formData.status);
    data.append("akreditasi", formData.akreditasi);
    data.append("tahun_berdiri", formData.tahun_berdiri);
    data.append("alamat", formData.alamat);
    data.append("kepala_sekolah_nama", formData.kepala_sekolah_nama);

    // ✅ TAMBAHAN
    data.append("total_students", formData.total_students || "0");

    if (formData.foto_kepala_sekolah) {
      data.append("foto_kepala_sekolah", formData.foto_kepala_sekolah);
    }

    axios
      .post("http://127.0.0.1:8000/api/settings", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(() => alert("Berhasil disimpan!"))
      .catch(() => alert("Gagal menyimpan"));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Pengaturan Website
        </h1>
        <p className="text-gray-500">
          Kelola informasi utama website sekolah
        </p>
      </div>

      <div className="p-6 bg-white shadow-md rounded-2xl">
        {/* KEPALA SEKOLAH */}
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Kepala Sekolah
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Nama Kepala Sekolah
            </label>

            <input
              type="text"
              name="kepala_sekolah_nama"
              value={formData.kepala_sekolah_nama}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Foto Kepala Sekolah
            </label>

            <input
              type="file"
              onChange={(e) => {
                if (e.target.files) {
                  setFormData({
                    ...formData,
                    foto_kepala_sekolah: e.target.files[0],
                  });
                }
              }}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        </div>

        {/* SAMBUTAN */}
        <div className="mt-8">
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Sambutan Kepala Sekolah
          </label>

          <textarea
            name="sambutan"
            value={formData.sambutan}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-3 border rounded-lg"
          />
        </div>

        {/* VISI MISI */}
        <div className="grid gap-6 mt-8 md:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Visi
            </label>

            <textarea
              name="visi"
              value={formData.visi}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Misi
            </label>

            <textarea
              name="misi"
              value={formData.misi}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>
        </div>

        {/* INFORMASI SEKOLAH */}
        <h2 className="mt-10 mb-4 text-xl font-semibold text-gray-800">
          Informasi Umum Sekolah
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            name="npsn"
            value={formData.npsn}
            onChange={handleChange}
            placeholder="NPSN"
            className="w-full px-4 py-3 border rounded-lg"
          />

          <input
            type="text"
            name="status"
            value={formData.status}
            onChange={handleChange}
            placeholder="Status"
            className="w-full px-4 py-3 border rounded-lg"
          />

          <input
            type="text"
            name="akreditasi"
            value={formData.akreditasi}
            onChange={handleChange}
            placeholder="Akreditasi"
            className="w-full px-4 py-3 border rounded-lg"
          />

          <input
            type="text"
            name="tahun_berdiri"
            value={formData.tahun_berdiri}
            onChange={handleChange}
            placeholder="Tahun Berdiri"
            className="w-full px-4 py-3 border rounded-lg"
          />

          {/* ✅ INPUT JUMLAH SISWA */}
          <input
            type="number"
            name="total_students"
            value={formData.total_students}
            onChange={handleChange}
            placeholder="Jumlah Siswa"
            className="w-full px-4 py-3 border rounded-lg"
          />
        </div>

        <div className="mt-6">
          <textarea
            name="alamat"
            value={formData.alamat}
            onChange={handleChange}
            rows={3}
            placeholder="Alamat Sekolah"
            className="w-full px-4 py-3 border rounded-lg"
          />
        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={handleSave}
            className="px-6 py-3 font-semibold text-white rounded-lg bg-primary-600 hover:bg-primary-700"
          >
            Simpan Pengaturan
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;