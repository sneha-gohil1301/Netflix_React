import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchFromTMDB } from "../api/tmdb";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    async function getDetails() {
      try {
        const details = await fetchFromTMDB(`movie/${id}`);
        setMovie(details);

        const vData = await fetchFromTMDB(`movie/${id}/videos`);
        setVideos(vData.results || []);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    }
    getDetails();
  }, [id]);

  if (!movie) return <div className="p-10 text-white">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto mt-24 px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-lg shadow-xl w-full"
          />
        </div>
        <div className="md:col-span-2 text-white">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-400 text-lg mb-6">{movie.overview}</p>
          
          {/* Example: Displaying a trailer if available */}
          {videos.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Trailer</h3>
              <div className="aspect-video">
                <iframe
                  className="w-full h-full rounded-lg"
                  src={`https://www.youtube.com/embed/${videos[0].key}`}
                  title="Trailer"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
