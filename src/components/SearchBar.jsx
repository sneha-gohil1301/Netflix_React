import React, { useState } from 'react';
import { fetchFromTMDB } from '../api/tmdb'; // Utility to fetch data
import { useNavigate } from 'react-router-dom';

export default function SearchBar() {
  const [q, setQ] = useState(""); // Search query state
  const [results, setResults] = useState([]); // Search results state
  const navigate = useNavigate();

  async function onSearch(e) {
    e.preventDefault();
    if (!q.trim()) return;

    try {
      const data = await fetchFromTMDB("search/movie", {
        query: q,
        include_adult: false,
      });
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <form onSubmit={onSearch} className="relative">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies..."
          className="bg-gray-800 px-3 py-1 rounded-md text-sm w-48 md:w-64 focus:outline-none"
        />
        {results.length > 0 && (
          <ul className="absolute right-0 mt-2 bg-gray-800 text-sm rounded-md overflow-hidden shadow-md w-48 md:w-64 z-50">
            {results.slice(0, 6).map((r) => (
              <li
                key={r.id}
                onClick={() => {
                  setResults([]); // Clear results after selection
                  navigate(`/movie/${r.id}`);
                }}
                className="px-3 py-2 hover:bg-gray-700 cursor-pointer border-b border-gray-700 last:border-none"
              >
                <div className="font-bold">{r.title}</div>
                <div className="text-xs text-gray-400">
                  {r.release_date ? r.release_date.slice(0, 4) : ""}
                </div>
              </li>
            ))}
          </ul>
        )}
      </form>
    </div>
  );
}
