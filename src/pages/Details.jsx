import { useEffect, useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { coverUrl } from "../utils/format";

export default function Details() {
  const { workId } = useParams();
  const location = useLocation();
  const fallbackDoc = location.state?.doc;
  const [work, setWork] = useState(null);

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${workId}.json`)
      .then((res) => res.json())
      .then(setWork);
  }, [workId]);

  const title = work?.title || fallbackDoc?.title || "Untitled";
  const coverId = work?.covers?.[0] || fallbackDoc?.cover_i;
  const subjects =
    work?.subjects || fallbackDoc?.subject || fallbackDoc?.subjects || [];
  const desc =
    typeof work?.description === "string"
      ? work.description
      : work?.description?.value;

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-block text-sm px-3 py-1.5 rounded-xl border"
      >
        &larr; Back
      </Link>

      <div className="grid md:grid-cols-[200px_1fr] gap-6">
        <img
          src={coverUrl(coverId, "L")}
          alt={title}
          className="w-full max-w-[240px] rounded-xl border"
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/240x360?text=No+Cover";
          }}
        />
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {fallbackDoc?.author_name && (
            <div className="mt-1">by {fallbackDoc.author_name.join(", ")}</div>
          )}
          {desc && <p className="mt-3">{desc}</p>}
          {subjects.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {subjects.map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-full border">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
