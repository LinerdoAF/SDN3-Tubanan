import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminPostCreate = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // 🔥 tetap pakai date di state (tidak masalah)
  const [date, setDate] = useState("");

  // prestasi
  const [juara, setJuara] = useState("");
  const [perlombaan, setPerlombaan] = useState("");
  const [tingkat, setTingkat] = useState("");
  const [pemenang, setPemenang] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/categories");
        setCategories(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Gagal mengambil kategori");
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("content", content);
      formData.append("category_id", categoryId);

      // 🔥 FIX UTAMA DI SINI
      formData.append("event_date", date);

      if (image) {
        formData.append("image", image);
      }

      // prestasi
      formData.append("juara", juara);
      formData.append("perlombaan", perlombaan);
      formData.append("tingkat", tingkat);
      formData.append("pemenang", pemenang);

      await axios.post("http://127.0.0.1:8000/api/posts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Postingan berhasil ditambahkan");

      setTimeout(() => {
        navigate("/admin/posts");
      }, 1500);

    } catch (error: any) {
      console.error(error);

      const message =
        error.response?.data?.message || "Gagal menambahkan postingan";

      toast.error(message);
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Tambah Postingan</h1>

      {/* KATEGORI */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Kategori</label>
        <select
          value={categoryId}
          onChange={(e) => {
            const value = e.target.value;
            setCategoryId(value);

            const selected = categories.find((cat) => cat.id == value);
            setSelectedCategory(selected?.name?.toLowerCase() || "");
          }}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- Pilih Kategori --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* JUDUL */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Judul</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* 🔥 TANGGAL */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Tanggal Kegiatan</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* KONTEN */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Konten</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded"
          rows={6}
        />
      </div>

      {/* PRESTASI */}
      {selectedCategory === "prestasi" && (
        <div className="p-4 mb-4 border rounded bg-gray-50">
          <h2 className="mb-2 font-bold">Data Prestasi</h2>

          <input type="text" placeholder="Juara" value={juara} onChange={(e) => setJuara(e.target.value)} className="w-full p-2 mb-2 border rounded" />
          <input type="text" placeholder="Perlombaan" value={perlombaan} onChange={(e) => setPerlombaan(e.target.value)} className="w-full p-2 mb-2 border rounded" />
          <input type="text" placeholder="Tingkat" value={tingkat} onChange={(e) => setTingkat(e.target.value)} className="w-full p-2 mb-2 border rounded" />
          <input type="text" placeholder="Pemenang" value={pemenang} onChange={(e) => setPemenang(e.target.value)} className="w-full p-2 border rounded" />
        </div>
      )}

      {/* GAMBAR */}
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Gambar</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(e.target.files ? e.target.files[0] : null)
          }
          className="w-full p-2 border rounded"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="px-6 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
      >
        Simpan
      </button>
    </div>
  );
};

export default AdminPostCreate;