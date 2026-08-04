import { useEffect, useState } from 'react';
import type { ITrack } from '../types/Track';
import type { SortBy } from '../types/SortBy';
import axios from 'axios';

export const PAGE_SIZE = 12;

export const useFetchTracks = (
  searchQuery = '',
  sortBy: SortBy | null = null,
  page = 0,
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

        const tracksResponse = await axios.get<{ data: ITrack[] }>(
          'https://api.audius.co/v1/tracks/search',
          {
            signal: controller.signal,
            params: {
              ...(normalizedQuery ? { query: normalizedQuery } : {}),
              ...(sortBy ? { sortMethod: sortBy } : {}),
              limit: PAGE_SIZE,
              offset: page * PAGE_SIZE,
              app_name: 'MyApp',
            },
          },
        );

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
  }, [normalizedQuery, sortBy, page]);

  return {
    tracks,
    loading,
    error,
    hasNext: tracks.length === PAGE_SIZE,
  };
};
