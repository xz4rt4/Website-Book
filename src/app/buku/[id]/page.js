import { notFound } from "next/navigation";
import BookDetailClient from "@/app/components/BookDetailClient";
import BookErrorUI from "@/app/components/BookErrorUI";

export const dynamic = "force-dynamic";

// ... (semua fungsi pembantu tetap sama — decodeSlugToPath, fetchJSON, dll)

export default async function BookDetail({ params }) {
  const { id: slug } = await params;
  const path = decodeSlugToPath(slug);

  if (!path) return notFound();

  const apiUrl = `https://openlibrary.org${path}.json`;

  let details;
  try {
    details = await fetchJSON(apiUrl);
  } catch (error) {
    console.error("Error fetching book details:", error);
    return <BookErrorUI message={`API Error: ${error.message}`} />;
  }

  // --- Data processing tetap sama seperti sebelumnya ---
  // (title, description, authors, etc.)
  // ↓↓↓
  const isWork = path.startsWith("/works/");
  const title = details?.title ?? "Untitled";
  const description = getDescription(details?.description) ?? "Tidak ada deskripsi.";

  let subjects = details?.subjects || [];
  if (!Array.isArray(subjects)) subjects = [];
  subjects = subjects
    .filter((s) => typeof s === "string" || (s && typeof s === "object"))
    .map((s) => (typeof s === "string" ? s : s?.name || String(s)))
    .slice(0, 12);

  const firstPublish =
    details?.first_publish_date ||
    details?.publish_date ||
    details?.created?.value?.slice(0, 10);

  const authors = await getAuthors(details);
  const coverUrl = coverUrlFromDetails(details);
  const externalHref = `https://openlibrary.org${path}`;

  const book = {
    title,
    description,
    subjects,
    first_publish_year: firstPublish,
    authors: authors.map((a) => ({ name: a.name })),
    coverUrl,
    openlibrary_url: externalHref,
  };

  return (
    <main className="relative mx-auto max-w-6xl px-6 py-10 text-gray-100">
      {/* 🔥 Decorative maroon glowing blobs */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-maroon-600/20 blur-3xl blob" />
      <div
        className="pointer-events-none absolute top-32 -right-10 h-40 w-40 rounded-full bg-red-800/25 blur-2xl blob"
        style={{ animationDelay: "2s" }}
      />

      {/* 📘 Book detail glass card */}
      <div className="glass rounded-3xl p-6 shadow-xl border border-maroon-700/40 transition-all">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-maroon-400 via-red-600 to-gray-400 bg-clip-text text-transparent">
          {book.title}
        </h1>

        <BookDetailClient book={book} bookKey={path} />
      </div>
    </main>
  );
}
