import { useEffect, useState } from 'react';
import type { ITrack } from '../types/Track';
import axios, { AxiosError } from 'axios';

export const useFetchTracks = () => {
  const [tracks, setTracks] = useState<ITrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTracks = async () => {
    try {
      setLoading(true);
      setError(null);

      const tracksResponse = await axios.get<{ data: ITrack[] }>(
        'https://api.audius.co/v1/tracks/trending',
        {
          params: {
            time: 'week',
            app_name: 'MyReactTSAxiosApp',
          },
        },
      );

      setTracks(tracksResponse.data.data);
      setLoading(false);
    } catch (err) {
      const error = err as AxiosError;
      setError(error.message || 'Failed to fetch tracks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  return { tracks, loading, error };
};
