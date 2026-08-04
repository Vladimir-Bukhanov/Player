import { useEffect, useState } from 'react';
import type { ITrack } from '../types/Track';
import type { SortBy } from '../utils/sortTracks';
import axios from 'axios';

export const useFetchTracks = (
  searchQuery = '',
  sortBy: SortBy | null = null,
) => {
  const [tracks, setTracks] = useState<ITrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim();

  useEffect(() => {
    const controller = new AbortController();

    const fetchTracks = async () => {
      try {
        setLoading(true);
        setError(null);

        const isSearch = normalizedQuery.length > 0;
        // trending не умеет sortMethod; для recent без поиска идём в search
        const useSearch = isSearch || sortBy === 'recent';

        const url = useSearch
          ? 'https://api.audius.co/v1/tracks/search'
          : 'https://api.audius.co/v1/tracks/trending';

        const params = useSearch
          ? {
              ...(isSearch ? { query: normalizedQuery } : {}),
              ...(sortBy ? { sortMethod: sortBy } : {}),
              app_name: 'MyApp',
            }
          : { time: 'week', app_name: 'MyApp' };

        const tracksResponse = await axios.get<{ data: ITrack[] }>(url, {
          signal: controller.signal,
          params,
        });

        setTracks(tracksResponse.data.data);
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          axios.isAxiosError(err) ? err.message : 'Failed to fetch tracks',
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchTracks();

    return () => {
      controller.abort();
    };
  }, [normalizedQuery, sortBy]);

  return { tracks, loading, error };
};
