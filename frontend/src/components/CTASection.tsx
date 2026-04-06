import { useState, useEffect } from "react";

const CTASection = () => {
  const [open, setOpen] = useState(false);

  // 🔥 Close pakai ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section className="py-16 text-center text-white bg-primary-600">
      <h2 className="mb-4 text-3xl font-bold">
        Penerimaan Peserta Didik Baru
      </h2>

      <p className="mb-6">
        Bergabunglah bersama sekolah kami sekarang juga!
      </p>

      {/* BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-3 font-semibold bg-white rounded-lg text-primary-600 hover:bg-gray-100"
      >
        Lihat Informasi
      </button>

      {/* 🔥 MODAL */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
        >
          {/* CONTENT (biar gak ke-close saat klik gambar) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl p-2 mx-4 bg-white rounded-lg"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setOpen(false)}
              className="absolute text-xl font-bold text-gray-600 top-2 right-3"
            >
              ✕
            </button>

            {/* IMAGE */}
            <img
              src="/brosur.png"
              alt="Brosur PPDB"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default CTASection;