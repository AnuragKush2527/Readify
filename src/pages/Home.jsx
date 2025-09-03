import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import BookCard from "../components/BookCard.jsx";
import { searchBooks } from "../hooks/useOpenLibrary.js";

export default function Home() {
  const [params, setParams] = useState({
    query: "harry potter",
    mode: "title",
    page: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({ docs: [], numFound: 0 });
  const pageSize = 20;

  const runSearch = async (next) => {
    setLoading(true);
    setError("");
    try {
      const res = await searchBooks(next);
      setData(res);
      setParams(next);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch(params);
  }, []);

  const total = data.numFound || 0;
  const totalPages = Math.min(Math.ceil(total / pageSize), 50);

  return (
    <div className="space-y-6">
      <SearchBar onSearch={(p) => runSearch(p)} initialQuery={params.query} />

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          {loading ? "Searching…" : `Found ${total.toLocaleString()} results`}{" "}
          {total ? `· Page ${params.page} of ${totalPages}` : ""}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => runSearch({ ...params, page: params.page - 1 })}
            disabled={params.page <= 1 || loading}
            className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={() => runSearch({ ...params, page: params.page + 1 })}
            disabled={params.page >= totalPages || loading}
            className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.docs?.map((doc) => (
          <BookCard key={doc.key} doc={doc} />
        ))}
      </div>
    </div>
  );
}
