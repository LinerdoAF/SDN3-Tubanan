import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

/* ================================
   ADMIN POSTS
================================ */
export const AdminPosts = () => {
  const [posts, setPosts] = useState<any[]>([]);

  const fetchPosts = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/posts");

    // Kalau API pakai pagination
    if (Array.isArray(res.data)) {
      setPosts(res.data);
    } else {
      setPosts(res.data.data);
    }

  } catch (err) {
    console.error(err);
  }
};

  useEffect(() => {
    fetchPosts();
  }, []);

const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/posts/${id}`);

      toast.success("Postingan berhasil dihapus");
      fetchPosts();
    } catch (err) {
      toast.error("Gagal menghapus postingan");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Kelola Postingan</h1>

      <div className="mb-6">
        <a
          href="/admin/posts/create"
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          + Tambah Postingan
        </a>
      </div>

      <div className="overflow-hidden bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Judul</th>
              <th className="p-4 text-left">Tanggal</th>
              <th className="p-4 text-left">Aksi</th>
            </tr>
          </thead>
         <tbody>
        {posts.map((post) => (
          <tr key={post.id} className="border-t">
            <td className="p-4">{post.title}</td>
            <td className="p-4">
              {new Date(post.created_at).toLocaleDateString("id-ID")}
            </td>
            <td className="p-4 space-x-4">
                <a
                  href={`/admin/posts/edit/${post.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </a>
                <button
                  onClick={() => {
                    if (window.confirm("Yakin ingin menghapus postingan ini?")) {
                      handleDelete(post.id);
                    }
                  }}
                  className="text-red-600 hover:underline"
                >
                  Hapus
                </button>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

import { useParams } from "react-router-dom";

interface Category {
  id: number;
  name: string;
}

export const AdminEditPost = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category_id: "",
  });

  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    // Ambil detail post
    axios.get(`http://127.0.0.1:8000/api/posts/${id}`)
      .then(res => {
        setFormData({
          title: res.data.title,
          content: res.data.content,
          category_id: res.data.category_id,
        });
      });

    // Ambil daftar kategori
    axios.get("http://127.0.0.1:8000/api/categories")
      .then(res => {
        setCategories(res.data);
      });

  }, [id]);

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/posts/${id}`,
        formData
      );
      alert("Berhasil diupdate");
    } catch (err) {
      alert("Gagal update");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">
        Edit Postingan
      </h1>

      {/* Title */}
      <input
        type="text"
        value={formData.title}
        onChange={(e) =>
          setFormData({ ...formData, title: e.target.value })
        }
        className="w-full p-2 mb-4 border"
      />

      {/* Category */}
      <select
        value={formData.category_id}
        onChange={(e) =>
          setFormData({ ...formData, category_id: e.target.value })
        }
        className="w-full p-2 mb-4 border"
      >
        <option value="">Pilih Kategori</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Content */}
      <textarea
        value={formData.content}
        onChange={(e) =>
          setFormData({ ...formData, content: e.target.value })
        }
        className="w-full p-2 mb-4 border"
        rows={6}
      />

      <button
        onClick={handleUpdate}
        className="px-4 py-2 text-white bg-blue-600 rounded"
      >
        Update
      </button>
    </div>
  );
};

/* ================================
   ADMIN TEACHERS
================================ */
export const AdminTeachers = () => {
  return <div>Halaman Kelola Guru</div>;
};

/* ================================
   ADMIN ACHIEVEMENTS
================================ */
import { achievementsAPI } from "../../services/api";


export const AdminAchievements = () => {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: "",
    competition: "",
    student_name: "",
    level: "",
    date: "",
  });

  const fetchData = async () => {
    try {
      const res = await achievementsAPI.getAll();
      setAchievements(res.data);
    } catch {
      toast.error("Gagal mengambil data ❌");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await achievementsAPI.create(form);
      toast.success("Prestasi berhasil ditambahkan ✅");
      setForm({
        title: "",
        competition: "",
        student_name: "",
        level: "",
        date: "",
      });
      fetchData();
    } catch {
      toast.error("Gagal menambahkan prestasi ❌");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus prestasi ini?")) return;
    await achievementsAPI.delete(id);
    toast.success("Prestasi dihapus 🗑️");
    fetchData();
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Kelola Prestasi
      </h1>

      {/* FORM */}
      <div className="p-6 mb-8 bg-white shadow rounded-xl">
        <h2 className="mb-4 text-lg font-semibold">Tambah Prestasi</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Juara (Contoh: Juara 1)"
            className="p-2 border rounded-lg"
            required
          />

          <input
            name="competition"
            value={form.competition}
            onChange={handleChange}
            placeholder="Lomba"
            className="p-2 border rounded-lg"
            required
          />

          <input
            name="student_name"
            value={form.student_name}
            onChange={handleChange}
            placeholder="Nama Siswa"
            className="p-2 border rounded-lg"
            required
          />

          <input
            name="level"
            value={form.level}
            onChange={handleChange}
            placeholder="Tingkat (Kabupaten / Provinsi)"
            className="p-2 border rounded-lg"
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="p-2 border rounded-lg"
            required
          />

          <div className="col-span-2">
            <button
              type="submit"
              className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="text-white bg-gray-800">
            <tr>
              <th className="p-3">Juara</th>
              <th className="p-3">Lomba</th>
              <th className="p-3">Nama Siswa</th>
              <th className="p-3">Tingkat</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {achievements.map((a) => (
              <tr key={a.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{a.title}</td>
                <td className="p-3">{a.competition}</td>
                <td className="p-3">{a.student_name}</td>
                <td className="p-3">{a.level}</td>
                <td className="p-3">{a.date}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {achievements.length === 0 && (
          <div className="p-6 text-center text-gray-500">
            Belum ada data prestasi
          </div>
        )}
      </div>
    </div>
  );
};
/* ================================
   ADMIN FACILITIES
================================ */
export const AdminFacilities = () => {
  return <div>Halaman Kelola Fasilitas</div>;
};

/* ================================
   ADMIN GALLERIES
================================ */
export const AdminGalleries = () => {
  return <div>Halaman Kelola Galeri</div>;
};

/* ================================
   ADMIN SETTINGS
================================ */
export const AdminSettings = () => {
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
  foto_kepala_sekolah: null as any, 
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
          foto_kepala_sekolah: null, // tambahkan ini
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

    {/* CARD */}
    <div className="p-6 bg-white shadow-md rounded-2xl">

      {/* ================= KEPALA SEKOLAH ================= */}
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Kepala Sekolah
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        {/* NAMA */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Nama Kepala Sekolah
          </label>
          <input
            type="text"
            name="kepala_sekolah_nama"
            value={formData.kepala_sekolah_nama}
            onChange={handleChange}
            className="w-full px-4 py-3 transition border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="Masukkan nama kepala sekolah"
          />
        </div>

        {/* FOTO */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Foto Kepala Sekolah
          </label>

          <input
            type="file"
            name="foto_kepala_sekolah"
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

      {/* ================= SAMBUTAN ================= */}
      <div className="mt-8">
        <label className="block mb-2 text-sm font-semibold text-gray-700">
          Sambutan Kepala Sekolah
        </label>
        <textarea
          name="sambutan"
          value={formData.sambutan}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 transition border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {/* ================= VISI MISI ================= */}
      <div className="grid gap-6 mt-8 md:grid-cols-2">

        {/* VISI */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Visi
          </label>
          <textarea
            name="visi"
            value={formData.visi}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 transition border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        {/* MISI */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Misi
          </label>
          <textarea
            name="misi"
            value={formData.misi}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 transition border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

      </div>

      {/* ================= INFORMASI SEKOLAH ================= */}
      <h2 className="mt-10 mb-4 text-xl font-semibold text-gray-800">
        Informasi Umum Sekolah
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            NPSN
          </label>
          <input
            type="text"
            name="npsn"
            value={formData.npsn}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Status
          </label>
          <input
            type="text"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Akreditasi
          </label>
          <input
            type="text"
            name="akreditasi"
            value={formData.akreditasi}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Tahun Berdiri
          </label>
          <input
            type="text"
            name="tahun_berdiri"
            value={formData.tahun_berdiri}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

      </div>

      {/* ALAMAT */}
      <div className="mt-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Alamat Sekolah
        </label>
        <textarea
          name="alamat"
          value={formData.alamat}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {/* BUTTON */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleSave}
          className="px-6 py-3 font-semibold text-white transition rounded-lg bg-primary-600 hover:bg-primary-700"
        >
          Simpan Pengaturan
        </button>
      </div>

    </div>
  </div>
);

};
