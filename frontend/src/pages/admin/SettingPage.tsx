import { useEffect, useState } from "react";
import axios from "axios";

export default function SettingPage() {
  const [sambutan, setSambutan] = useState("");
  const [visi, setVisi] = useState("");
  const [misi, setMisi] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/settings")
      .then(res => {
        setSambutan(res.data.sambutan || "");
        setVisi(res.data.visi || "");
        setMisi(res.data.misi || "");
      })
      .catch(err => {
        console.error(err);
      });
  }, []);

  const handleSave = () => {
    axios.post("http://127.0.0.1:8000/api/settings", {
      sambutan,
      visi,
      misi
    })
    .then(() => {
      alert("Berhasil disimpan!");
    })
    .catch(err => {
      console.error(err);
      alert("Gagal menyimpan");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Pengaturan Website</h2>

      <div>
        <label>Sambutan Kepala Sekolah</label>
        <textarea
          value={sambutan}
          onChange={(e) => setSambutan(e.target.value)}
          rows={5}
          style={{ width: "100%" }}
        />
      </div>

      <div>
        <label>Visi</label>
        <textarea
          value={visi}
          onChange={(e) => setVisi(e.target.value)}
          rows={4}
          style={{ width: "100%" }}
        />
      </div>

      <div>
        <label>Misi</label>
        <textarea
          value={misi}
          onChange={(e) => setMisi(e.target.value)}
          rows={4}
          style={{ width: "100%" }}
        />
      </div>

      <button onClick={handleSave} style={{ marginTop: "15px" }}>
        Simpan
      </button>
    </div>
  );
}
