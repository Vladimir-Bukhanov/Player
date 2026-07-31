import type { ITrack } from '../types/Track';

export type SortBy = 'popular' | 'recent';

export const sortTracks = (tracks: ITrack[], sortBy: SortBy): ITrack[] => {
  if (sortBy === 'popular') {
    return [...tracks].sort((a, b) => b.play_count - a.play_count);
  }

  return [...tracks].sort((a, b) => {
    const dateA = a.release_date ? new Date(a.release_date).getTime() : 0;
    const dateB = b.release_date ? new Date(b.release_date).getTime() : 0;

    return dateB - dateA;
  });
};
