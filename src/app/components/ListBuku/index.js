"use client";
import Image from "next/image";
import Link from "next/link";

const ListBuku = ({ books }) => {
  if (!books || books.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-6 italic">
        Tidak ada data buku 😢
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 justify-items-center">
      {books.map((book, idx) => {
        const coverId = book.cover_id ?? book.cover_i;
        const editionId = book.cover_edition_key ?? (Array.isArray(book.edition_key) ? book.edition_key[0] : null);
        const worksKey = book.key;
        const preferredPath = editionId ? `/books/${editionId}` : worksKey ?? null;

        const title = book.title ?? book.title_suggest ?? "Untitled";
        const author =
          book.authors?.[0]?.name ?? (book.author_name ? book.author_name[0] : "Anonim");
        const imgSrc = coverId
          ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
          : "https://placehold.co/300x400?text=No+Cover";
        const slug = preferredPath
          ? (preferredPath.startsWith("/") ? preferredPath.slice(1) : preferredPath).replaceAll("/", "-")
          : null;

        return (
          <div
            key={preferredPath ?? `book-${idx}`}
            className="group relative w-[220px] sm:w-60 md:w-[260px]"
          >
            {slug ? (
              <Link href={`/buku/${slug}`} className="block">
                <article className="relative rounded-2xl p-4 glass ring-1 ring-maroon-700/30 hover:ring-maroon-500/60 hover:shadow-[0_0_15px_rgba(128,0,0,0.4)] transition-all duration-300 w-full">
                  <div
                    className="relative w-full overflow-hidden rounded-lg bg-maroon-950/30 ring-1 ring-maroon-800/30"
                    style={{ aspectRatio: "2 / 3" }}
                  >
                    <Image
                      src={imgSrc}
                      alt={title}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      sizes="(max-width: 640px) 220px, (max-width: 768px) 240px, (max-width: 1024px) 260px, 260px"
                    />
                  </div>

                  <h2
                    className="font-semibold mt-3 text-maroon-200 truncate bg-gradient-to-r from-maroon-300 via-red-400 to-gray-200 bg-clip-text text-transparent"
                    title={title}
                  >
                    {title}
                  </h2>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-maroon-800/50 text-maroon-200 px-2 py-0.5 text-xs font-medium ring-1 ring-maroon-700/60">
                      {author}
                    </span>
                  </div>

                  <div className="absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-maroon-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </article>
              </Link>
            ) : (
              <article className="relative rounded-2xl p-4 glass ring-1 ring-maroon-700/30 w-full">
                <div
                  className="relative w-full overflow-hidden rounded-lg bg-maroon-950/30 ring-1 ring-maroon-800/30"
                  style={{ aspectRatio: "2 / 3" }}
                >
                  <Image
                    src={imgSrc}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 220px, (max-width: 768px) 240px, (max-width: 1024px) 260px, 260px"
                  />
                </div>
                <h2
                  className="font-semibold mt-3 text-maroon-200 truncate bg-gradient-to-r from-maroon-300 via-red-400 to-gray-200 bg-clip-text text-transparent"
                  title={title}
                >
                  {title}
                </h2>
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-maroon-800/50 text-maroon-200 px-2 py-0.5 text-xs font-medium ring-1 ring-maroon-700/60">
                    {author}
                  </span>
                </div>
              </article>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ListBuku;
