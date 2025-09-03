import { Link } from "react-router-dom";
import { coverUrl } from "../utils/format.js";
import { useFavourites } from "../hooks/FavouritesContext.jsx";
import { Star } from "lucide-react";

export default function BookCard({ doc }) {
  const authors = doc.author_name?.join(", ") || "Unknown author";
  const year = doc.first_publish_year || "—";
  const workId = doc.key?.split("/").pop();

  const { favs, toggleFavourite } = useFavourites();
  const isFavourite = favs.some((book) => book.key === doc.key);

  return (
    <div className="rounded-2xl border border-[#E0E0E0] dark:border-gray-800 overflow-hidden bg-white dark:bg-black flex gap-4 p-4">
      
      <img
        src={coverUrl(doc.cover_i, "M")}
        alt={doc.title}
        className="w-24 h-36 object-cover rounded-lg flex-shrink-0"
        onError={(e) => {
          e.currentTarget.src =
            "https://via.placeholder.com/128x193?text=No+Cover";
        }}
      />

      
      <div className="flex-1 flex flex-col justify-between">
        
        <div className="flex justify-between items-start">
          <Link
            to={`/book/${workId}`}
            state={{ doc }}
            className="font-semibold text-base hover:underline pr-2"
          >
            {doc.title}
          </Link>
          <button
            onClick={() => toggleFavourite(doc)}
            className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
            title={isFavourite ? "Remove from favourites" : "Add to favourites"}
          >
            <Star
              size={20}
              className={
                isFavourite
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-400"
              }
            />
          </button>
        </div>

        
        <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
          {authors}
        </div>

        
        <div className="text-sm text-gray-500 dark:text-gray-400">
          First published: {year}
        </div>
      </div>
    </div>
  );
}
