import ListBuku from "./components/ListBuku";
import Search from "./components/Search";
import Navbar from "./components/Navbar";

export default async function Home() {
  const res = await fetch(
    "https://openlibrary.org/subjects/fantasy.json?limit=12",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Gagal ambil data buku!");
  }

  const data = await res.json();

  return (
    <main className="relative mx-auto max-w-7xl px-6 py-10 text-gray-100">
      {/* 🌸 Decorative glow blobs (lembut maroon-pink tone) */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-52 w-52 rounded-full bg-rose-700/25 blob" />
      <div
        className="pointer-events-none absolute top-28 -right-10 h-40 w-40 rounded-full bg-rose-500/20 blob"
        style={{ animationDelay: "2s" }}
      />

      {/* 🔝 Navbar */}
      <Navbar />

      {/* 🪄 Hero Section */}
      <section className="relative mb-10 text-center sm:text-left">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
          <span className="bg-gradient-to-r from-rose-400 via-rose-600 to-red-700 bg-clip-text text-transparent">
            📚 Koleksi Buku Fantasy
          </span>
        </h1>
        <p className="text-gray-300 max-w-2xl leading-relaxed">
          Jelajahi dunia penuh imajinasi dan keajaiban.  
          Temukan kisah terbaik untuk menemanimu dalam petualangan literasi.
        </p>
      </section>

      {/* 🔍 Search Panel */}
      <section className="glass rounded-2xl p-5 sm:p-6 border border-rose-700/30 shadow-[0_0_25px_rgba(139,0,0,0.25)] transition-all hover:shadow-[0_0_35px_rgba(220,20,60,0.35)]">
        <Search initialBooks={data.works} />
      </section>

      {/* 🌹 Rekomendasi Section */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-rose-400 to-rose-600 bg-clip-text text-transparent">
            ✨ Rekomendasi Buku
          </h2>
        </div>
        <ListBuku books={data.works} />
      </section>
    </main>
  );
}
