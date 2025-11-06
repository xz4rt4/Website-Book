"use client";
import { useState } from "react";
import ListBuku from "../ListBuku";

const Search = ({ initialBooks = [] }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(initialBooks);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchCount, setSearchCount] = useState(0);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!query.trim()) {
      setResults(initialBooks);
      setSearchCount(0);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=24`
      );
      if (!res.ok) throw new Error("Gagal mencari buku");
      const data = await res.json();

      const mapped = data.docs.map((doc) => ({
        key: doc.key ?? doc.cover_edition_key ?? doc.edition_key?.[0],
        cover_id: doc.cover_i,
        title: doc.title,
        authors: doc.author_name
          ? doc.author_name.map((n) => ({ name: n }))
          : [],
      }));

      setResults(mapped);
      setSearchCount(data.numFound || mapped.length);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan");
      setSearchCount(0);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuery("");
    setResults(initialBooks);
    setError(null);
    setSearchCount(0);
  };

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-[#FBEAEA] mb-1 flex items-center gap-2">
          🔍{" "}
          <span className="bg-gradient-to-r from-[#FFD1BA] via-[#F8AFA6] to-[#FAD0C9] bg-clip-text text-transparent">
            Cari Buku
          </span>
        </h2>
        <p className="text-sm text-[#EEC9C9]">
          Temukan buku favorit Anda dari jutaan koleksi
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="relative mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Input */}
          <div className="flex-1 relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#A84E5D] via-[#C56676] to-[#D57E91] rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C78E8E] text-lg">
                🔎
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul, penulis, ISBN, atau kata kunci..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-[#A84E5D]/40 bg-[#2B0E13]/70 text-[#FFECEC] placeholder:text-[#C78E8E] focus:outline-none focus:ring-2 focus:ring-[#D57E91] transition-all duration-200 shadow-sm"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 bg-gradient-to-r from-[#A84E5D] via-[#C56676] to-[#D57E91] text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="hidden sm:inline">Mencari...</span>
                </>
              ) : (
                <span className="hidden sm:inline">Cari</span>
              )}
            </button>

            {query && (
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-3.5 bg-[#3E1C23] text-[#FFD1BA] font-medium rounded-xl hover:bg-[#552730] active:scale-95 transition-all duration-200"
                title="Reset pencarian"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Info */}
      <div className="min-h-6 mb-4">
        {loading && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#3E1C23] border border-[#A84E5D]/50 text-[#FFD1BA]">
            <div className="flex gap-1">
              <div
                className="w-2 h-2 bg-[#A84E5D] rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-[#C56676] rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-[#D57E91] rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
            <p className="text-sm font-medium">
              Sedang mencari buku untuk Anda...
            </p>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#4B1E22] border border-[#D57E91]/40 text-[#FFD1BA]">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="text-sm font-medium">Terjadi kesalahan: {error}</p>
              <p className="text-xs text-[#EEC9C9]">
                Silakan coba lagi dengan kata kunci lain
              </p>
            </div>
          </div>
        )}

        {!loading && !error && query && searchCount > 0 && (
          <div className="flex items-center justify-between p-4 rounded-xl bg-[#311016]/80 border border-[#A84E5D]/40 text-[#FFD1BA]">
            <div className="flex items-center gap-3">
              <span className="text-xl">✨</span>
              <div>
                <p className="text-sm font-semibold">
                  Ditemukan {searchCount.toLocaleString()} hasil
                </p>
                <p className="text-xs text-[#EEC9C9]">untuk “{query}”</p>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-[#A84E5D]/30 text-[#FFD1BA] ring-1 ring-inset ring-[#C56676]/40">
              {results.length} ditampilkan
            </span>
          </div>
        )}

        {!loading && !error && query && searchCount === 0 && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#3E1C23]/90 border border-[#C56676]/50 text-[#FFD1BA]">
            <span className="text-xl">🤔</span>
            <div>
              <p className="text-sm font-medium">Tidak ada hasil ditemukan</p>
              <p className="text-xs text-[#EEC9C9]">
                Coba gunakan kata kunci yang berbeda atau lebih umum
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Hasil Buku */}
      <ListBuku books={results} />
    </div>
  );
};

export default Search;
