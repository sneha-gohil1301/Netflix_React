import React, { useState, useEffect } from 'react';
import { fetchFromTMDB, imageUrl } from "../api/tmdb";

const HeroSlider = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await fetchFromTMDB("trending/movie/week");
      setItems(data.results.slice(0, 5));
    })();
  }, []);

  return (
    <div className="relative h-[60vh] md:h-[75vh] overflow-hidden rounded-b-lg">
      {items.map((item, i) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === 0 ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          style={{
            backgroundImage: `linear-gradient(to right, rgba(6,6,6,0.7), rgba(6,6,6,0.7)),
              url(${imageUrl(item.backdrop_path, "w780")})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto h-full flex items-center p-6">
            <div className="max-w-2xl text-white">
              <h1 className="text-3xl md:text-5xl font-bold">
                {item.title || item.name || item.original_name}
              </h1>

              <p className="mt-4 text-lg line-clamp-3">
                {item.overview}
              </p>

              <div className="mt-6 flex gap-3">
                <button className="bg-white text-black px-4 py-2 rounded-md font-semibold">
                  Play
                </button>
                <button className="bg-gray-700 bg-opacity-70 text-white px-4 py-2 rounded-md font-semibold">
                  My List
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroSlider;
