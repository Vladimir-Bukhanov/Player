import type { ITrack } from '../../types/Track';

const FAVORITES_STORAGE_KEY = 'favorites';

export const loadFavorites = (): ITrack[] => {
  try {
    const raw = sessionStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ITrack[]) : [];
  } catch {
    return [];
  }
};

export const saveFavorites = (favorites: ITrack[]) => {
  sessionStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
};
