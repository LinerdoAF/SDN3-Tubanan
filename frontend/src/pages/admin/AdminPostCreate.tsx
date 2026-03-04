import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminPostCreate = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoryId, setCategoryId] = useState("");
 

  useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Gagal mengambil kategori", error);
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
      if (image) {
        formData.append("image", image);
      }

      await axios.post("http://127.0.0.1:8000/api/posts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Postingan berhasil ditambahkan!");
      navigate("/admin/posts");
    } catch (error: any) {
  console.error(error.response?.data);
  alert(JSON.stringify(error.response?.data));
}
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Tambah Postingan</h1>

      <div className="mb-4">
        <div className="mb-4">
        <label className="block mb-2 font-semibold">Kategori</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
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
             <label className="block mb-2 font-semibold">Judul</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold">Konten</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded"
          rows={6}
        />
      </div>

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