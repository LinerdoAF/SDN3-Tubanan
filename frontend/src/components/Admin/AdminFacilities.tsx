import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

interface Facility {
  id: number;
  name: string;
  description: string;
  image?: string;
}

const AdminFacilities = () => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const fetchFacilities = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/facilities");
      setFacilities(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);

      if (image) {
        formData.append("image", image);
      }

      await axios.post("http://127.0.0.1:8000/api/facilities", formData);

      toast.success("Fasilitas berhasil ditambahkan");

      setName("");
      setDescription("");
      setImage(null);

      fetchFacilities();
    } catch (err) {
      toast.error("Gagal menambahkan fasilitas");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/facilities/${id}`);

      toast.success("Fasilitas berhasil dihapus");

      fetchFacilities();
    } catch {
      toast.error("Gagal menghapus fasilitas");
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Kelola Fasilitas</h1>

      {/* FORM TAMBAH */}
      <div className="p-6 mb-8 bg-white rounded shadow">
        <h2 className="mb-4 text-xl font-semibold">Tambah Fasilitas</h2>

        <input
          type="text"
          placeholder="Nama Fasilitas"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
              <th className="p-4 text-left">Nama</th>
              <th className="p-4 text-left">Deskripsi</th>
              <th className="p-4 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {facilities.map((facility) => (
              <tr key={facility.id} className="border-t">
                <td className="p-4">
                  {facility.image && (
                    <img
                      src={`http://localhost:8000/storage/${facility.image}`}
                      className="object-cover w-16 h-16 rounded"
                    />
                  )}
                </td>

                <td className="p-4">{facility.name}</td>

                <td className="p-4">
                  {facility.description.substring(0, 80)}...
                </td>

                <td className="p-4">
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Yakin ingin menghapus fasilitas ini?"
                        )
                      ) {
                        handleDelete(facility.id);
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

export default AdminFacilities;