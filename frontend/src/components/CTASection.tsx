import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-16 text-white bg-primary-600">

      <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">

        <h2 className="mb-4 text-3xl font-bold">
          Bergabunglah Bersama Kami
        </h2>

        <p className="mb-8 text-xl text-primary-100">
          Daftarkan putra-putri Anda untuk mendapatkan pendidikan terbaik
        </p>

        <Link
          to="/profil"
          className="inline-block px-8 py-3 font-semibold transition-colors bg-white rounded-lg text-primary-600 hover:bg-gray-100"
        >
          Informasi PPDB
        </Link>

      </div>

    </section>
  );
};

export default CTASection;