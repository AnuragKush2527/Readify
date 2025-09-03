export function coverUrl(coverId, size = "M") {
  if (!coverId) return `https://via.placeholder.com/128x193?text=No+Cover`;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
