import { createContext, useContext, useState, useEffect } from "react";

const FavouritesContext = createContext();
const KEY = "favouriteBooks";

export function FavouritesProvider({ children }) {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        setFavs(JSON.parse(raw));
      } catch {
        setFavs([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favs));
  }, [favs]);

  const toggleFavourite = (book) => {
    setFavs((prev) => {
      const exists = prev.find((b) => b.key === book.key);
      if (exists) {
        return prev.filter((b) => b.key !== book.key);
      } else {
        return [...prev, book];
      }
    });
  };

  const isFavourite = (key) => favs.some((b) => b.key === key);

  return (
    <FavouritesContext.Provider value={{ favs, toggleFavourite, isFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error("useFavourites must be used within a FavouritesProvider");
  }
  return context;
}
