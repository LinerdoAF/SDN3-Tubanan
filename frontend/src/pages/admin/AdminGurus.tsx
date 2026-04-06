import { useEffect, useState } from "react";
import { teachersAPI } from "../../services/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminGurus = () => {
  const [gurus, setGurus] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  const fetchGurus = async () => {
    try {
      const res = await teachersAPI.getAll();
      setGurus(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Gagal ambil data ❌");
    }
  };

  useEffect(() => {
    fetchGurus();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nama", name);
    if (image) formData.append("image", image);

    try {
      if (editId) {
        await teachersAPI.update(editId, formData);
        toast.success("Berhasil update guru ");
      } else {
        await teachersAPI.create(formData);
        toast.success("Berhasil tambah guru ");
      }

      setName("");
      setImage(null);
      setEditId(null);
      fetchGurus();
    } catch (error) {
      console.error(error);
      toast.error("Gagal simpan");
    }
  };

  const handleEdit = (g: any) => {
    setName(g.nama);
    setEditId(g.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin mau hapus?")) return;

    try {
      await teachersAPI.delete(id);
      toast.success("Berhasil hapus ");
      fetchGurus();
    } catch (error) {
      console.error(error);
      toast.error("Gagal hapus");
    }
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Data Guru</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4 p-4 bg-white shadow-md rounded-xl md:flex-row"
      >
        <input
          type="text"
          placeholder="Nama Guru"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded md:w-1/3"
          required
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files![0])}
          className="w-full p-2 border rounded md:w-1/3"
        />

        <button
          type="submit"
          className="px-4 py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700"
        >
          {editId ? "Update" : "Tambah"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setImage(null);
            }}
            className="px-4 py-2 text-white bg-gray-400 rounded"
          >
            Batal
          </button>
        )}
      </form>

      {/* LIST */}
      <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {gurus.map((g) => (
          <div
            key={g.id}
            className="overflow-hidden transition bg-white shadow-md rounded-xl hover:shadow-lg"
          >
            <img
              src={
                g.image
                  ? `http://localhost:8000/storage/${g.image}`
                  : "https://via.placeholder.com/300"
              }
              className="object-cover w-full h-48"
            />

            <div className="flex items-center justify-between p-4">
              <p className="font-semibold">{g.nama}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(g)}
                  className="text-sm text-yellow-500 hover:text-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(g.id)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TOAST */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default AdminGurus;