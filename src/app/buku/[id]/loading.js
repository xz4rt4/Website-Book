export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-[320px,1fr] gap-6 items-start">
        
        {/* Kartu kiri */}
        <div className="glass rounded-2xl p-4 border border-maroon-700/30">
          {/* Poster shimmer */}
          <div className="h-[440px] rounded-xl bg-gradient-to-br from-maroon-800/50 to-gray-800/40 animate-pulse" />

          {/* Tombol dummy */}
          <div className="mt-4 flex gap-3">
            <div className="h-10 w-40 rounded-lg bg-gradient-to-r from-maroon-900/40 to-maroon-700/40 animate-pulse" />
            <div className="h-10 w-28 rounded-lg bg-gradient-to-r from-gray-700/40 to-maroon-800/40 animate-pulse" />
          </div>
        </div>

        {/* Kartu kanan (detail shimmer) */}
        <div className="space-y-5">
          <div className="h-10 w-3/4 bg-gradient-to-r from-maroon-800/40 to-gray-700/40 rounded-lg animate-pulse" />
          <div className="h-6 w-1/2 bg-gradient-to-r from-gray-700/40 to-maroon-800/40 rounded-md animate-pulse" />
          <div className="h-24 w-full bg-gradient-to-r from-gray-800/40 to-maroon-700/40 rounded-lg animate-pulse" />

          {/* Tag shimmer */}
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-7 w-20 rounded-full bg-gradient-to-r from-maroon-900/40 to-gray-700/40 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
