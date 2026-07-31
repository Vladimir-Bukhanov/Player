import { useMemo } from 'react';
import type { ITrack } from '../../types/Track';
import { getRecommendedTracks } from '../../utils/getRecommendedTracks';
import CompositionItem from '../CompositionItem/CompositionItem';
import styles from './Recommended.module.css';

type RecommendedProps = {
  tracks: ITrack[];
};

export default function Recommended({ tracks }: RecommendedProps) {
  const recommendedTracks = useMemo(
    () => getRecommendedTracks(tracks, 5),
    [tracks],
  );

  if (recommendedTracks.length === 0) {
    return null;
  }

  return (
    <section className={styles.recommended}>
      <p className={styles.recommended__title}>Recommended</p>
      <div className={styles.recommended__container}>
        <div className={styles.recommended__compositions}>
          {recommendedTracks.map((track) => (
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
