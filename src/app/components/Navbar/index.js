"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <nav className="rounded-2xl p-4 mb-6 flex items-center justify-between bg-[#6B2737]/90 backdrop-blur-md shadow-md border border-[#A84E5D]/40">
      {/* Logo & Judul */}
      <div className="text-xl font-bold bg-gradient-to-r from-[#FAD0C9] via-[#F8AFA6] to-[#FFD1BA] bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
        📚 WebBook
      </div>

      {/* Menu kanan */}
      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-[#FBE9EA] hidden sm:inline">
              Halo, <span className="font-semibold text-[#FFD1BA]">{session.user.name}</span>
            </span>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 text-sm font-medium text-white bg-[#A84E5D] hover:bg-[#C56676] rounded-lg transition-colors shadow-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => router.push('/auth/login')}
              className="px-4 py-2 text-sm font-medium text-[#FFD1BA] border border-[#D57E91] hover:bg-[#A84E5D]/30 rounded-lg transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => router.push('/auth/register')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#C56676] hover:bg-[#D57E91] rounded-lg transition-colors shadow-sm"
            >
              Daftar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
