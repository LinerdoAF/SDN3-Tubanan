import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

interface Category {
  id: number;
  name: string;
}

const AdminEditPost = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category_id: "",
  });

  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/posts/${id}`)
      .then((res) => {
        setFormData({
          title: res.data.title,
          content: res.data.content,
          category_id: res.data.category_id,
        });
      });

    axios.get("http://127.0.0.1:8000/api/categories").then((res) => {
      setCategories(res.data);
    });
  }, [id]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/posts/${id}`, formData);
      alert("Berhasil diupdate");
    } catch {
      alert("Gagal update");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit Postingan</h1>

      <input
        type="text"
        value={formData.title}
        onChange={(e) =>
          setFormData({ ...formData, title: e.target.value })
        }
        className="w-full p-2 mb-4 border"
      />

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

export default AdminEditPost;