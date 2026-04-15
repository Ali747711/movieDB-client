import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SearchField, Chip, Skeleton } from '@heroui/react';
import { Link } from 'react-router';

import { searchMovies, getMovies } from '@/lib/api/movies';
import { useDebounce } from '@/hooks/useDebounce';
import type { Movie } from '@/lib/types/movies';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_GENRE = 'All';

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState(ALL_GENRE);
  const [genres, setGenres] = useState<string[]>([]);
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 350);

  // Derive available genres from all movies on first open
  useEffect(() => {
    if (!isOpen || genres.length > 0) return;
    getMovies().then((movies) => {
      const unique = [...new Set(movies.flatMap((m) => m.genres ?? []))].sort();
      setGenres(unique);
    });
  }, [isOpen, genres.length]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedGenre(ALL_GENRE);
      setResults([]);
    }
  }, [isOpen]);

  // Fetch results whenever debounced query or genre changes
  useEffect(() => {
    if (!isOpen) return;

    const hasFilter = debouncedQuery || selectedGenre !== ALL_GENRE;
    if (!hasFilter) {
      setResults([]);
      return;
    }

    setLoading(true);
    searchMovies({
      ...(debouncedQuery && { title: debouncedQuery }),
      ...(selectedGenre !== ALL_GENRE && { genre: selectedGenre }),
    })
      .then(setResults)
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [debouncedQuery, selectedGenre, isOpen]);

  // Close on Escape (Cmd+K toggle is handled by App)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const hasFilter = debouncedQuery || selectedGenre !== ALL_GENRE;

  return createPortal(
    <div className="fixed inset-0 z-50 flex flex-col items-center pt-[8vh] px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-2xl bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">

        {/* Search input */}
        <div className="p-4 border-b border-border">
          <SearchField
            value={query}
            onChange={setQuery}
            aria-label="Search movies"
            autoFocus
            className="w-full"
          >
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input
                placeholder="Search movies by title…"
                className="w-full"
              />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
        </div>

        {/* Genre filter chips */}
        {genres.length > 0 && (
          <div className="flex gap-2 px-4 py-3 flex-wrap border-b border-border overflow-x-auto">
            {[ALL_GENRE, ...genres].map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className="cursor-pointer shrink-0"
              >
                <Chip
                  size="sm"
                  color={selectedGenre === genre ? 'accent' : 'default'}
                  variant={selectedGenre === genre ? 'primary' : 'soft'}
                >
                  {genre}
                </Chip>
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto">
          {loading ? (
            <div className="p-4 flex flex-col gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-[72px] rounded-xl" />
              ))}
            </div>
          ) : results.length > 0 ? (
            <ul role="listbox">
              {results.map((movie) => (
                <li key={movie.imdbId}>
                  <Link
                    to={`/movies/${movie.imdbId}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-muted transition-colors focus-visible:outline-none focus-visible:bg-muted"
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="h-[72px] w-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{movie.title}</p>
                      {movie.releaseDate && (
                        <p className="text-sm text-muted-foreground">{movie.releaseDate}</p>
                      )}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {movie.genres?.slice(0, 3).map((g) => (
                          <Chip key={g} size="sm" color="default" variant="soft">
                            {g}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : hasFilter && !loading ? (
            <p className="text-center text-muted-foreground py-12 text-sm">
              No movies found
            </p>
          ) : (
            <p className="text-center text-muted-foreground py-12 text-sm">
              Type to search, or pick a genre above
            </p>
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="px-4 py-2 border-t border-border flex items-center gap-4 text-xs text-muted-foreground">
          <span>
            <kbd className="bg-muted px-1.5 py-0.5 rounded font-mono">↩</kbd> to open
          </span>
          <span>
            <kbd className="bg-muted px-1.5 py-0.5 rounded font-mono">Esc</kbd> to close
          </span>
          <span>
            <kbd className="bg-muted px-1.5 py-0.5 rounded font-mono">⌘K</kbd> to toggle
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
