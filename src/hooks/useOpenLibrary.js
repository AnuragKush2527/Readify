const API = "https://openlibrary.org/search.json";

function buildParams({ query, mode = "title", page = 1, limit = 20 }) {
  const p = new URLSearchParams();

  switch (mode) {
    case "isbn":
      p.set("isbn", query);
      break;
    case "author":
      p.set("author", query);
      break;
    case "subject":
      p.set("subject", query);
      break;
    case "title":
    default:
      p.set("title", query);
      break;
  }

  p.set("page", String(page));
  p.set("limit", String(limit));

  return p;
}

export async function searchBooks(opts) {
  const params = buildParams(opts);
  const url = `${API}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch results");
  const json = await res.json();
  return { docs: json.docs || [], numFound: json.numFound || 0 };
}
