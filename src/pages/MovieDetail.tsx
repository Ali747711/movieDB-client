import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Button, Chip, Skeleton, Spinner, TextArea, toast } from '@heroui/react';
import { ArrowLeft, Play } from '@gravity-ui/icons';
import { getMovie, postReview } from '@/lib/api/movies';
import type { Movie } from '@/lib/types/movies';

const MovieDetail = () => {
  const { imdbId } = useParams<{ imdbId: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviewBody, setReviewBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!imdbId) return;
    setLoading(true);
    getMovie(imdbId)
      .then(setMovie)
      .catch(() => {
        toast.danger('Movie not found');
        navigate('/');
      })
      .finally(() => setLoading(false));
  }, [imdbId, navigate]);

  const handleSubmitReview = async () => {
    if (!reviewBody.trim() || !movie) return;
    setSubmitting(true);
    try {
      await postReview(reviewBody.trim(), movie.imdbId);
      toast.success('Review submitted!');
      setReviewBody('');
      const updated = await getMovie(movie.imdbId);
      setMovie(updated);
    } catch {
      toast.danger('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSkeleton />;
  if (!movie) return null;

  const heroImage = movie.backdrops?.[0] ?? movie.poster;
  const galleryImages = movie.backdrops?.length > 1 ? movie.backdrops : [];

  return (
    <div className="pb-16">
      {/* Back button */}
      <Button
        variant="tertiary"
        size="sm"
        className="mb-6 -ml-2"
        onPress={() => navigate(-1)}
      >
        <ArrowLeft className="size-4" />
        Back
      </Button>

      {/* Hero backdrop */}
      <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden mb-8">
        <img
          src={heroImage}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 sm:p-8">
          <h1 className="text-white text-2xl sm:text-4xl font-bold mb-1 leading-tight">
            {movie.title}
          </h1>
          {movie.releaseDate && (
            <p className="text-white/60 text-sm mb-3">{movie.releaseDate}</p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {movie.genres?.map((genre) => (
              <Chip key={genre} size="sm" color="default" variant="soft">
                {genre}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      {/* Trailer button */}
      {movie.trailerLink && (
        <div className="mb-8">
          <Button
            onPress={() => window.open(movie.trailerLink, '_blank', 'noopener,noreferrer')}
          >
            <Play className="size-4" />
            Watch Trailer
          </Button>
        </div>
      )}

      {/* Backdrops gallery */}
      {galleryImages.length > 0 && (
        <div className="mb-10">
          <h2 className="font-semibold text-base mb-3">Images</h2>
          <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1">
            {galleryImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${movie.title} scene ${i + 1}`}
                loading="lazy"
                className="h-36 w-auto rounded-xl object-cover shrink-0 border border-border"
              />
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
        {/* Reviews */}
        <div>
          <h2 className="font-semibold text-base mb-4">
            Reviews ({movie.reviewIds?.length ?? 0})
          </h2>
          {movie.reviewIds?.length > 0 ? (
            <div className="flex flex-col gap-3">
              {movie.reviewIds.map((review, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-border text-sm leading-relaxed"
                >
                  {review.body}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm italic">
              No reviews yet. Be the first to review!
            </p>
          )}
        </div>

        {/* Review form */}
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold text-base">Write a Review</h2>
          <TextArea
            fullWidth
            rows={5}
            placeholder="Share your thoughts about this movie..."
            value={reviewBody}
            onChange={(e) => setReviewBody(e.target.value)}
            disabled={submitting}
          />
          <Button
            className="w-fit"
            isDisabled={!reviewBody.trim() || submitting}
            onPress={handleSubmitReview}
          >
            {submitting ? (
              <>
                <Spinner size="sm" color="current" />
                Submitting...
              </>
            ) : (
              'Submit Review'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

function LoadingSkeleton() {
  return (
    <div className="pb-16">
      <Skeleton className="h-8 w-20 rounded-lg mb-6" />
      <Skeleton className="h-72 sm:h-96 rounded-2xl mb-8" />
      <Skeleton className="h-10 w-36 rounded-xl mb-8" />
      <div className="flex gap-3 mb-10">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-36 w-56 rounded-xl shrink-0" />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-16 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default MovieDetail;
