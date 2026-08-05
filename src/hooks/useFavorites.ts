import { useTypedSelector } from './useTypedSelector';

export const useFavorites = () => useTypedSelector((state) => state.favorites);

export const useIsFavorite = (trackId: string) =>
  useTypedSelector((state) =>
    state.favorites.some((track) => track.id === trackId),
  );
