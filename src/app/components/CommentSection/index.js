"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CommentSection({ bookId }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComments();
  }, [bookId]);

  const fetchComments = async () => {
    try {
      const response = await fetch(`/api/comments?bookId=${bookId}`);
      if (response.ok) {
        const data = await response.json();
        setComments(data);
      }
    } catch (err) {
      console.error("Error fetching comments:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!session) {
      router.push("/auth/login");
      return;
    }

    if (!newComment.trim()) {
      setError("Komentar tidak boleh kosong");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment, bookId }),
      });

      if (response.ok) {
        const comment = await response.json();
        setComments([comment, ...comments]);
        setNewComment("");
      } else {
        const data = await response.json();
        setError(data.error || "Gagal menambahkan komentar");
      }
    } catch {
      setError("Terjadi kesalahan, silakan coba lagi");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!confirm("Yakin ingin menghapus komentar ini?")) return;

    try {
      const response = await fetch(`/api/comments?id=${commentId}`, { method: "DELETE" });
      if (response.ok) {
        setComments(comments.filter((c) => c.id !== commentId));
      } else {
        alert("Gagal menghapus komentar");
      }
    } catch {
      alert("Terjadi kesalahan");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="mt-8 glass rounded-3xl border border-maroon-700/40 p-6 text-gray-200 shadow-lg">
      <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-maroon-400 via-red-500 to-gray-300 bg-clip-text text-transparent">
        Komentar ({comments.length})
      </h3>

      {/* ✍️ Form komentar */}
      {status === "authenticated" ? (
        <form onSubmit={handleSubmit} className="mb-8">
          {error && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-800 rounded-md text-red-200">
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="comment" className="block text-sm font-medium text-maroon-200 mb-2">
              Tulis komentar Anda
            </label>
            <textarea
              id="comment"
              rows="4"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-maroon-950/40 border border-maroon-700 focus:outline-none focus:ring-2 focus:ring-maroon-400 focus:border-maroon-400 text-gray-100 placeholder-gray-400"
              placeholder="Bagikan pendapat Anda tentang buku ini..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-lg bg-maroon-600 hover:bg-maroon-500 font-medium text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Mengirim..." : "Kirim Komentar"}
          </button>
        </form>
      ) : (
        <div className="mb-8 p-4 glass border border-maroon-700/40 rounded-md text-gray-300">
          <p>
            Anda harus{" "}
            <button
              onClick={() => router.push("/auth/login")}
              className="text-maroon-400 hover:text-maroon-300 font-semibold underline underline-offset-2"
            >
              login
            </button>{" "}
            untuk menambahkan komentar.
          </p>
        </div>
      )}

      {/* 💬 Daftar komentar */}
      {isLoading ? (
        <div className="text-center py-8 text-gray-400">Memuat komentar...</div>
      ) : comments.length === 0 ? (
        <div className="text-center py-8 text-gray-400 italic">
          Belum ada komentar. Jadilah yang pertama!
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-xl glass border border-maroon-700/40 hover:border-maroon-400/60 transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-maroon-200">{comment.user.name}</h4>
                  <p className="text-xs text-gray-400">{formatDate(comment.createdAt)}</p>
                </div>
                {session?.user?.id === comment.userId && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="text-red-400 hover:text-red-300 text-sm font-medium"
                  >
                    Hapus
                  </button>
                )}
              </div>
              <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
