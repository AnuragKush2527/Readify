import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Details from "./pages/Details.jsx";
import Favourites from "./pages/Favourites.jsx";
import { useEffect } from "react";

function useDarkMode() {
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };
  return toggle;
}

export default function App() {
  const toggleDark = useDarkMode();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-300 dark:bg-slate-950">
      <header className="bg-slate-950 dark:bg-black backdrop-blur sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 py-1 text-lg">
        <div className="container-xl flex items-center justify-between py-0">
        <div className="rounded-lg p-3 text-white hover:shadow-md hover:shadow-cyan-400 hover:text-cyan-400">
          <Link to="/" className="font-bold text-lg">
            📚 READIFY
          </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/favourites"
              className="text-sm text-white p-3 rounded-lg hover:shadow-md hover:shadow-cyan-400 hover:text-cyan-400"
            >
              ⭐ Favourites
            </Link>
            <a
              href="https://openlibrary.org/developers/api"
              target="_blank"
              className="text-sm text-white p-3 rounded-lg hover:shadow-md hover:shadow-cyan-400 hover:text-cyan-400"
            >
              Open Library API
            </a>
            <button
              onClick={toggleDark}
              className="px-3 py-1.5 rounded-xl text-white border hover:border-cyan-400 dark:hover:bg-slate-950 hover:shadow-md hover:shadow-cyan-400"
            >
              Toggle Theme
            </button>
          </div>
        </div>
      </header>

      <main className="container-xl py-6 bg-gray-400 dark:bg-slate-950">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:workId" element={<Details />} />
          <Route path="/favourites" element={<Favourites />} /> {/* ⬅️ New route */}
        </Routes>
      </main>

      <footer className="border-t border-gray-100 dark:border-gray-800 py-6">
        <div className="container-xl text-center text-lg text-gray-500 dark:text-gray-400">
          READIFY - Collection of All Books and Novels
        </div>
      </footer>
    </div>
  );
}
