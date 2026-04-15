import { useState } from 'react';
import { Button, Chip, Modal, Spinner, TextArea, toast } from '@heroui/react';
import { Play } from '@gravity-ui/icons';
import { getMovie, postReview } from '@/lib/api/movies';
import type { Movie } from '@/lib/types/movies';

interface MovieDetailModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export function MovieDetailModal({ movie, onClose }: MovieDetailModalProps) {
  const [reviews, setReviews] = useState(movie?.reviewIds ?? []);
  const [reviewBody, setReviewBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Sync reviews when a new movie is selected
  if (movie && reviews !== movie.reviewIds && reviewBody === '') {
    setReviews(movie.reviewIds ?? []);
  }

  const handleSubmitReview = async () => {
    if (!reviewBody.trim() || !movie) return;
    setSubmitting(true);
    try {
      await postReview(reviewBody.trim(), movie.imdbId);
      toast.success('Review submitted!');
      setReviewBody('');
      const updated = await getMovie(movie.imdbId);
      setReviews(updated.reviewIds ?? []);
    } catch {
      toast.danger('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal.Backdrop
      isOpen={!!movie}
      onOpenChange={(open) => !open && onClose()}
      variant="blur"
    >
      <Modal.Container size="lg" scroll="inside">
        <Modal.Dialog>
          <Modal.CloseTrigger />

          {movie && (
            <>
              {/* Backdrop hero */}
              {movie.backdrops?.[0] && (
                <div className="relative w-full h-52 overflow-hidden">
                  <img
                    src={movie.backdrops[0]}
                    alt={`${movie.title} backdrop`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
              )}

              <Modal.Header>
                <Modal.Heading>{movie.title}</Modal.Heading>
                {movie.releaseDate && (
                  <p className="text-sm text-muted-foreground mt-0.5">{movie.releaseDate}</p>
                )}
                {movie.genres?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {movie.genres.map((genre) => (
                      <Chip key={genre} size="sm" color="accent" variant="soft">
                        {genre}
                      </Chip>
                    ))}
                  </div>
                )}
              </Modal.Header>

              <Modal.Body className="flex flex-col gap-6">
                {/* Trailer button */}
                {movie.trailerLink && (
                  <Button
                    variant="secondary"
                    className="w-fit"
                    onPress={() => window.open(movie.trailerLink, '_blank', 'noopener,noreferrer')}
                  >
                    <Play className="size-4" />
                    Watch Trailer
                  </Button>
                )}

                {/* Reviews list */}
                <div>
                  <h4 className="font-semibold text-sm mb-3">
                    Reviews ({reviews.length})
                  </h4>
                  {reviews.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {reviews.map((review, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl border border-border text-sm leading-relaxed"
                        >
                          {review.body}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm italic">No reviews yet. Be the first!</p>
                  )}
                </div>

                {/* Review form */}
                <div className="flex flex-col gap-3">
                  <h4 className="font-semibold text-sm">Write a Review</h4>
                  <TextArea
                    fullWidth
                    rows={4}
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
              </Modal.Body>
            </>
          )}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
