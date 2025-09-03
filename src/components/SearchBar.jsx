import { useState, Fragment } from "react";
import booksImg from "../assets/books.jpg";
import { Listbox } from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/24/solid";

const modes = ["title", "author", "subject", "isbn"];

export default function SearchBar({ onSearch, initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [mode, setMode] = useState("title");

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch({ query, mode, page: 1 });
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl shadow-smooth p-4 md:px-20 md:py-48 space-y-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${booksImg})` }}
    >
      <div className="flex flex-col md:flex-row gap-3 relative">
        <div className="flex-1 flex gap-2">
          
          <Listbox value={mode} onChange={setMode}>
            {({ open }) => (
              <div className="relative">
                <Listbox.Button className="w-36 text-lg text-white rounded-xl bg-transparent backdrop-blur-sm hover:backdrop-blur-md border-2 px-4 py-4 text-white-500 flex justify-between items-center">
                  <span className="capitalize">{mode}</span>
                  <ChevronUpDownIcon className="w-5 h-5 text-gray-500" />
                </Listbox.Button>

                {open && (
                  <Listbox.Options className="absolute mt-1 w-36 rounded-xl bg-transparent backdrop-blur-sm border-2 shadow-lg z-50 overflow-hidden">
                    {modes.map((m) => (
                      <Listbox.Option key={m} value={m} as={Fragment}>
                        {({ active, selected }) => (
                          <li
                            className={`px-3 py-2 text-white cursor-pointer capitalize bg-transparent backdrop-blur-sm hover:text-cyan-500 hover:backdrop-blur-xl ${
                              active ? "" : ""
                            } ${selected ? "font-semibold" : ""}`}
                          >
                            {m}
                          </li>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                )}
              </div>
            )}
          </Listbox>

          <input
            type="text"
            placeholder={`Search by ${mode}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-xl text-lg border-2 text-white border-white backdrop-blur-sm hover:backdrop-blur-md bg-transparent px-4 py-2"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-xl border-2 bg-slate-950 shadow-slate-600 shadow-md text-lg text-white hover:text-slate-950 px-12 py-2 hover:bg-transparent border-slate-950"
        >
          Search
        </button>
      </div>
    </form>
  );
}
