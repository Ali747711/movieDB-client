import { useState, useEffect } from 'react';
import { Skeleton } from '@heroui/react';
import { MovieCard } from '@/components/MovieCard';
import { getMovies } from '@/lib/api/movies';
import type { Movie } from '@/lib/types/movies';

const SKELETON_COUNT = 10;

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies()
      .then(setMovies)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Now Playing</h1>
        <p className="text-muted-foreground text-sm">Browse and review the latest movies</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {loading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <Skeleton key={i} className="aspect-2/3 rounded-2xl" />
            ))
          : movies.map((movie) => (
              <MovieCard key={movie.imdbId} movie={movie} />
            ))}
      </div>
    </main>
  );
};

export default Home;
