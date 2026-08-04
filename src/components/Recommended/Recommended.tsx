import { useFetchRecommendedTracks } from '@/hooks/useFetchRecommendedTracks';

import CompositionItem from '@/components/CompositionItem/CompositionItem';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import Loader from '@/components/Loader/Loader';
import styles from './Recommended.module.css';

export default function Recommended() {
  const { tracks, loading, error } = useFetchRecommendedTracks();

  if (!loading && !error && tracks.length === 0) return null;

  return (
    <section className={styles.recommended}>
      <p className={styles.recommended__title}>Recommended</p>
      <div className={styles.recommended__container}>
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        <div className={styles.recommended__compositions}>
          {tracks.map((track) => (
            <CompositionItem
              key={track.id}
              composition={track}
              variant="recommended"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
