import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

interface Achievement {
  id: number;
  title: string;
  description?: string;
  image?: string;
}

const AdminAchievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const fetchAchievements = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/achievements");
      setAchievements(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);

      if (image) {
        formData.append("image", image);
      }

      await axios.post("http://127.0.0.1:8000/api/achievements", formData);

      toast.success("Prestasi berhasil ditambahkan");

      setTitle("");
      setDescription("");
      setImage(null);

      fetchAchievements();
    } catch {
      toast.error("Gagal menambahkan prestasi");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/achievements/${id}`);

      toast.success("Prestasi berhasil dihapus");

      fetchAchievements();
    } catch {
      toast.error("Gagal menghapus prestasi");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Kelola Prestasi</h1>

      {/* FORM TAMBAH */}
      <div className="p-6 mb-8 bg-white rounded shadow">
        <h2 className="mb-4 text-xl font-semibold">Tambah Prestasi</h2>

        <input
          type="text"
          placeholder="Judul Prestasi"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        />

        <textarea
          placeholder="Deskripsi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          rows={4}
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          className="mb-4"
        />

        <button
          onClick={handleSubmit}
          className="px-4 py-2 text-white rounded bg-primary-600"
        >
          Simpan
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Gambar</th>
              <th className="p-4 text-left">Judul</th>
              <th className="p-4 text-left">Deskripsi</th>
              <th className="p-4 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {achievements.map((achievement) => (
              <tr key={achievement.id} className="border-t">
                <td className="p-4">
                  {achievement.image && (
                    <img
                      src={`http://localhost:8000/storage/${achievement.image}`}
                      className="object-cover w-16 h-16 rounded"
                    />
                  )}
                </td>

                <td className="p-4">{achievement.title}</td>

                <td className="p-4">
                {achievement.description
                    ? achievement.description.substring(0, 80) + "..."
                    : "-"}
                </td>

                <td className="p-4">
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Yakin ingin menghapus prestasi ini?"
                        )
                      ) {
                        handleDelete(achievement.id);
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

export default AdminAchievements;