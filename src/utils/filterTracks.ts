import type { ITrack } from '../types/Track';

export const filterTracks = (tracks: ITrack[], query: string): ITrack[] => {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return tracks;
  }
  return tracks.filter(
    (t) =>
      t.title.toLowerCase().includes(normalized) ||
      t.user.name.toLowerCase().includes(normalized) ||
      t.user.handle.toLowerCase().includes(normalized),
  );
};
