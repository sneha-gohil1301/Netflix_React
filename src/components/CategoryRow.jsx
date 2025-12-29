import React, { useState, useEffect, useRef } from 'react';
import { fetchFromTMDB } from '../api/tmdb';
import MovieCard from './MovieCard';

export default function CategoryRow({
  title = "Popular",
  endpoint = "movie/popular" }) {
  const [items, setItems] = useState([]);
  const scrollRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchFromTMDB(endpoint, {
        language: 'en-US',
        page: 1
      });
      setItems(data.results || []);
    };
    fetchData();
  }, [endpoint]);

  const scroll = (dir) => {
    if (!scrollRef.current) return;

    const { current } = scrollRef;
    const scrollAmount = window.innerWidth < 640 ? 250 : window.innerWidth < 1024 ? 400 : 600;

    scrollRef.current.scrollBy({
      left: dir === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="my-8 w-full">
      <div className="flex items-center justify-between px-4 md:px-8">
        <h3 className="text-lg md:text-xl font-semibold">{title}</h3>
        <div className="flex gap-2">
          <button
            className="bg-black/40 hover:bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full transition"
            onClick={() => scroll('left')}
          >
            &lt;
          </button>
          <button
            className="bg-black/40 hover:bg-black/60 backdrop-blur-sm px-3 py-2 rounded-full transition"
            onClick={() => scroll('right')}
          >
            &gt;
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-4 flex gap-4 px-4 md:px-8 overflow-x-auto scrollbar-hide"
      >
        {items.map((item) => (
          <div key={item.id} className="flex-shrink-0 w-[150px] md:w-[200px] lg:w-[250px] transition-transform duration-300 hover:scale-105">
            <MovieCard movie={item} />
          </div>
        ))}
      </div>
    </section>
  );
}