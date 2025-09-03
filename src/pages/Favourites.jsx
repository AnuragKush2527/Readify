import { useFavourites } from "../hooks/FavouritesContext.jsx";
import BookCard from "../components/BookCard.jsx";

export default function Favourites() {
  const { favs } = useFavourites();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Your Favourites</h1>
      {favs.length === 0 ? (
        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          No favourites yet. Go add some ★
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favs.map((doc) => (
            <BookCard key={doc.key} doc={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
