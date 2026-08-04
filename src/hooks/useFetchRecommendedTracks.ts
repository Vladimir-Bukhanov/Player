import { useEffect, useState } from 'react';
import type { ITrack } from '../types/Track';
import axios from 'axios';

const RECOMMENDED_LIMIT = 5;

export const useFetchRecommendedTracks = () => {
  const [tracks, setTracks] = useState<ITrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
              limit: RECOMMENDED_LIMIT,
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
  }, []);

  return { tracks, loading, error };
};
