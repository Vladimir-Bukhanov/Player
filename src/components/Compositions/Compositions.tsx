import { useFetchTracks } from '../../hooks/useFetchTracks';
import CompositionsList from '../CompositionsList/CompositionsList';
import styles from './Compositions.module.css';

export default function Compositions() {
  const { tracks, loading, error } = useFetchTracks();

  return (
    <section className={styles.compositions}>
      <p className={styles.compositions__title}>Search results</p>
      {loading && <p>Loading...</p>}
      {error && <p>Error...</p>}
      <CompositionsList compositions={tracks} />
    </section>
  );
}
