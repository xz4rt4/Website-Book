import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center text-gray-100">
      {/* Judul */}
      <h1 className="text-3xl font-extrabold mb-3">
        <span className="bg-gradient-to-r from-maroon-600 via-red-700 to-gray-700 bg-clip-text text-transparent">
          📕 Buku Tidak Ditemukan
        </span>
      </h1>

      {/* Deskripsi */}
      <p className="text-gray-400 mb-8">
        Sepertinya buku yang kamu cari belum tersedia.  
        Coba cari judul lain, atau kembali ke halaman utama.
      </p>

      {/* Tombol kembali */}
      <Link
        href="/"
        className="inline-flex items-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-maroon-800 to-red-700 hover:from-red-700 hover:to-maroon-600 transition-all duration-300 font-medium shadow-lg shadow-maroon-900/30"
      >
        🔙 Kembali ke Beranda
      </Link>
    </main>
  );
}
