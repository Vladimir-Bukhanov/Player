import type { ITrack } from '../types/Track';

export const getRecommendedTracks = (tracks: ITrack[], count = 5): ITrack[] => {
  if (tracks.length <= count) {
    return [...tracks];
  }

  const tracksArr = [...tracks];

  for (let i = tracksArr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [tracksArr[i], tracksArr[j]] = [tracksArr[j], tracksArr[i]];
  }

  return tracksArr.slice(0, count);
};
