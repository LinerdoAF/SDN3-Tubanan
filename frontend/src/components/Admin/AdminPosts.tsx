import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AdminPosts = () => {
  const [posts, setPosts] = useState<any[]>([]);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/posts");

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
    } catch {
      toast.error("Gagal menghapus postingan");
    }
  };

  // 🔥 helper format tanggal
  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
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
              <th className="p-4 text-left">Tanggal Kegiatan</th>
              <th className="p-4 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-t">
                <td className="p-4">{post.title}</td>

                {/* 🔥 pakai event_date */}
                <td className="p-4">
                  {formatDate(post.event_date)}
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
                      if (
                        window.confirm(
                          "Yakin ingin menghapus postingan ini?"
                        )
                      ) {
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

export default AdminPosts;