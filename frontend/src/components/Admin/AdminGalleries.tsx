import { useEffect, useState } from "react";
import { galleriesAPI } from "../../services/api";
import axios from "axios";

const AdminGalleries = () => {
  const [galleries, setGalleries] = useState<any[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [editImage, setEditImage] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // ✅ LOAD DATA
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await galleriesAPI.getAll();
      setGalleries(res.data);
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal mengambil data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ✅ UPLOAD
  const handleUpload = async () => {
    if (!image) {
      alert("Pilih gambar dulu!");
      return;
    }

    try {
      setActionLoading(true);

      const formData = new FormData();
      formData.append("image", image);

      await galleriesAPI.create(formData);

      alert("Upload berhasil");
      setImage(null);
      loadData();
    } catch (error) {
      console.error(error);
      alert("Upload gagal");
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin mau hapus?")) return;

    try {
      setActionLoading(true);

      await axios.delete(`http://localhost:8000/api/galleries/${id}`);

      alert("Berhasil dihapus");
      loadData();
    } catch (error) {
      console.error(error);
      alert("Gagal hapus");
    } finally {
      setActionLoading(false);
    }
  };

  // ✅ UPDATE
  const handleUpdate = async () => {
    if (!editId) return;

    try {
      setActionLoading(true);

      const formData = new FormData();

      if (editImage) {
        formData.append("image", editImage);
      }

      formData.append("_method", "PUT");

      await axios.post(
        `http://localhost:8000/api/galleries/${editId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Berhasil diupdate");

      setEditId(null);
      setEditImage(null);
      loadData();
    } catch (error) {
      console.error(error);
      alert("Gagal update");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="max-w-6xl px-4 py-6 mx-auto">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">
        Admin Galeri
      </h1>

      {/* UPLOAD */}
      <div className="p-5 mb-6 bg-white border rounded-xl">
        <h2 className="mb-3 text-sm font-medium text-gray-600">
          Upload Gambar
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="file"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="text-sm"
          />

          <button
            onClick={handleUpload}
            disabled={actionLoading}
            className="px-4 py-2 text-sm font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {actionLoading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>

      {/* LIST */}
      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : galleries.length === 0 ? (
        <p className="text-sm text-gray-500">Belum ada gambar</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {galleries.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden transition bg-white border rounded-xl group"
            >
              <img
                src={`http://localhost:8000/storage/${item.image}`}
                className="object-cover w-full h-40 transition group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-start justify-end gap-2 p-2 transition opacity-0 group-hover:opacity-100 bg-black/30">
                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={actionLoading}
                  className="px-2 py-1 text-xs text-white bg-red-500 rounded disabled:opacity-50"
                >
                  Hapus
                </button>

                <button
                  onClick={() => setEditId(item.id)}
                  className="px-2 py-1 text-xs text-white bg-yellow-500 rounded"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDIT PANEL */}
      {editId && (
        <div className="p-5 mt-6 bg-white border rounded-xl">
          <h2 className="mb-3 text-sm font-medium text-gray-600">
            Edit Gambar
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="file"
              onChange={(e) => setEditImage(e.target.files?.[0] || null)}
              className="text-sm"
            />

            <button
              onClick={handleUpdate}
              disabled={actionLoading}
              className="px-4 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {actionLoading ? "Updating..." : "Update"}
            </button>

            <button
              onClick={() => setEditId(null)}
              className="px-4 py-2 text-sm text-white bg-gray-400 rounded-lg hover:bg-gray-500"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGalleries;