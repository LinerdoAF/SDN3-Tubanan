import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const AdminEditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [categories, setCategories] = useState<any[]>([]);

  // 🔥 STATE TANGGAL
  const [eventDate, setEventDate] = useState("");

  // 🔥 STATE PRESTASI
  const [juara, setJuara] = useState("");
  const [perlombaan, setPerlombaan] = useState("");
  const [pemenang, setPemenang] = useState("");
  const [tingkat, setTingkat] = useState("");

  useEffect(() => {
    fetchPost();
    fetchCategories();
  }, []);

  // =========================
  // Ambil data lama
  // =========================
  const fetchPost = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/posts/${id}`
      );

      const data = res.data;

      setTitle(data.title || "");
      setContent(data.content || "");
      setCategoryId(data.category_id || 0);
      setPreview(`http://127.0.0.1:8000/${data.image}`);

      // 🔥 SET TANGGAL (WAJIB FORMAT YYYY-MM-DD)
      setEventDate(data.event_date?.slice(0, 10) || "");

      // 🔥 SET DATA PRESTASI
      setJuara(data.juara || "");
      setPerlombaan(data.perlombaan || "");
      setPemenang(data.pemenang || "");
      setTingkat(data.tingkat || "");

    } catch (err) {
      console.error(err);
      toast.error("Gagal mengambil data");
    }
  };

  // =========================
  // Ambil kategori
  // =========================
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/categories");
      setCategories(res.data.data || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // Update data
  // =========================
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("category_id", String(categoryId));

    // 🔥 KIRIM TANGGAL
    formData.append("event_date", eventDate);

    // 🔥 KIRIM DATA PRESTASI
    formData.append("juara", juara);
    formData.append("perlombaan", perlombaan);
    formData.append("pemenang", pemenang);
    formData.append("tingkat", tingkat);

    if (image) {
      formData.append("image", image);
    }

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/posts/${id}?_method=PUT`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Postingan berhasil diperbarui");
      navigate("/admin/posts");

    } catch (err) {
      console.error(err);
      toast.error("Gagal memperbarui");
    }
  };

  // 🔥 CEK KATEGORI PRESTASI
  const isPrestasi = categoryId == 2;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Edit Postingan</h1>

      <form onSubmit={handleUpdate} className="space-y-4">

        {/* Kategori */}
        <div>
          <label className="block mb-1">Kategori</label>
          <select
            className="w-full p-2 border rounded"
            value={categoryId}
            onChange={(e) => setCategoryId(Number(e.target.value))}
          >
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* 🔥 TANGGAL */}
        <div>
          <label className="block mb-1">Tanggal Kegiatan</label>
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        {/* Judul */}
        <div>
          <label className="block mt-3 mb-1">Judul</label>
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Konten */}
        <div>
          <label className="block mb-1">Konten</label>
          <textarea
            className="w-full p-2 border rounded"
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        {/* 🔥 FORM KHUSUS PRESTASI */}
        {isPrestasi && (
          <div className="p-4 space-y-3 bg-white border rounded">
            <h3 className="font-semibold text-black">
              Data Prestasi
            </h3>

            <input
              type="text"
              placeholder="Juara"
              value={juara}
              onChange={(e) => setJuara(e.target.value)}
              className="w-full p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Perlombaan"
              value={perlombaan}
              onChange={(e) => setPerlombaan(e.target.value)}
              className="w-full p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Nama Pemenang"
              value={pemenang}
              onChange={(e) => setPemenang(e.target.value)}
              className="w-full p-2 border rounded"
            />

            <select
              value={tingkat}
              onChange={(e) => setTingkat(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="">Pilih Tingkat</option>
              <option value="Sekolah">Sekolah</option>
              <option value="Kecamatan">Kecamatan</option>
              <option value="Kabupaten">Kabupaten</option>
              <option value="Provinsi">Provinsi</option>
              <option value="Nasional">Nasional</option>
            </select>
          </div>
        )}

        {/* Upload */}
        <div>
          <label className="block mb-1">Ganti Gambar</label>
          <input
            type="file"
            className="w-full"
            onChange={(e) => {
              if (e.target.files) {
                const file = e.target.files[0];
                setImage(file);
                setPreview(URL.createObjectURL(file));
              }
            }}
          />
        </div>

        {/* Preview */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="object-cover w-32 h-32 mt-2 rounded"
          />
        )}

        <button
          type="submit"
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          Perbarui
        </button>

      </form>
    </div>
  );
};

export default AdminEditPost;