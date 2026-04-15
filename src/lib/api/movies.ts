import api from '@/lib/axios';
import type { Movie } from '@/lib/types/movies';
import type { Review } from '@/lib/types/reviews';

export const getMovies = async (): Promise<Movie[]> => {
  const { data } = await api.get<Movie[]>('/movies');
  return data;
};

export interface SearchParams {
  title?: string;
  genre?: string;
}

export const searchMovies = async (params: SearchParams): Promise<Movie[]> => {
  const { data } = await api.get<Movie[]>('/movies', { params });
  return data;
};

export const getMovie = async (imdbId: string): Promise<Movie> => {
  const { data } = await api.get<Movie>(`/movies/${imdbId}`);
  return data;
};

export const postReview = async (reviewBody: string, imdbId: string): Promise<Review> => {
  const { data } = await api.post<Review>('/reviews', { reviewBody, imdbId });
  return data;
};
