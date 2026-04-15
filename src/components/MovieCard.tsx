import { Chip } from '@heroui/react';
import { Link } from 'react-router';
import type { Movie } from '@/lib/types/movies';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      to={`/movies/${movie.imdbId}`}
      className="group relative w-full aspect-2/3 overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 block"
    >
      <img
        src={movie.poster}
        alt={movie.title}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* persistent gradient + title */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 group-hover:opacity-0 transition-opacity duration-200">
        <p className="text-white font-semibold text-sm truncate">{movie.title}</p>
      </div>

      {/* hover overlay */}
      <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
        <p className="text-white font-bold text-base leading-snug">{movie.title}</p>
        {movie.releaseDate && (
          <p className="text-white/60 text-xs">{movie.releaseDate}</p>
        )}
        <div className="flex flex-wrap gap-1">
          {movie.genres?.slice(0, 2).map((genre) => (
            <Chip key={genre} size="sm" color="default" variant="soft">
              {genre}
            </Chip>
          ))}
        </div>
      </div>
    </Link>
  );
}
