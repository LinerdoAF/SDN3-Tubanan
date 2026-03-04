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

  // =========================
  // Ambil data lama
  // =========================
 useEffect(() => {
  fetchPost();
  fetchCategories();
}, []);

 const fetchPost = async () => {
  try {
    const res = await axios.get(
      `http://127.0.0.1:8000/api/posts/${id}`
    );

    setTitle(res.data.title);
    setContent(res.data.content);
    setCategoryId(res.data.category_id); // 🔥 INI WAJIB
    setPreview(`http://127.0.0.1:8000/${res.data.image}`);
  } catch (err) {
    console.error(err);
    toast.error("Gagal mengambil data");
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

  const fetchCategories = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/categories");
    setCategories(res.data.data || res.data);
  } catch (err) {
    console.error(err);
  }
};

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Edit Postingan</h1>

      {/* Kategori */}
        <div>
          <label className="block mb-1 space-y-4">Kategori</label>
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

      <form onSubmit={handleUpdate} className="space-y-4">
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

            {/* Upload Gambar Baru */}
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