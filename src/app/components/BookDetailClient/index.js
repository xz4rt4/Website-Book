"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import DetailPage from "@/app/pages/DetailPage";
import CommentSection from "@/app/components/CommentSection";

export default function BookDetailClient({ book, bookKey }) {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <>
      {/* 🌹 Navbar Elegan */}
      <header className="mb-8 flex items-center justify-between rounded-2xl glass border border-maroon-700/40 px-5 py-4 shadow-md">
        <button
          onClick={() => router.push("/")}
          className="text-base font-semibold text-maroon-300 hover:text-maroon-100 transition-all"
        >
          ← Kembali ke Beranda
        </button>

        <div className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-maroon-400 via-red-600 to-gray-300 bg-clip-text text-transparent">
          Detail Buku
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="hidden sm:inline text-sm text-gray-200">
                Halo, <span className="font-medium text-maroon-200">{session.user.name}</span>
              </span>
              <button
                onClick={() => signOut()}
                className="text-sm font-medium text-red-400 hover:text-red-300 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/auth/login")}
              className="text-sm font-medium text-maroon-300 hover:text-maroon-100 transition-all"
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* 📘 Detail Buku */}
      <div className="glass rounded-3xl p-6 border border-maroon-700/40 shadow-lg">
        <DetailPage book={book} />
      </div>

      {/* 💬 Komentar */}
      <section className="mt-10 glass rounded-3xl p-6 border border-maroon-700/40 shadow-md">
        <h2 className="text-xl font-semibold mb-4 bg-gradient-to-r from-maroon-400 via-red-600 to-gray-300 bg-clip-text text-transparent">
          Komentar
        </h2>
        <CommentSection bookId={bookKey} />
      </section>
    </>
  );
}
