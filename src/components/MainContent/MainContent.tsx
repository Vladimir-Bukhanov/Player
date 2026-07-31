import { useState } from 'react';
import { useFetchTracks } from '../../hooks/useFetchTracks';
import type { SortBy } from '../../utils/sortTracks';
import Compositions from '../Compositions/Compositions';
import Player from '../Player/Player';
import Recommended from '../Recommended/Recommended';
import SearchTerm from '../SearchTerm/SearchTerm';
import styles from './MainContent.module.css';

export default function MainContent() {
  const [sortBy, setSortBy] = useState<SortBy | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { tracks, loading, error } = useFetchTracks();

  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm value={searchQuery} onChange={setSearchQuery} />
        <Player sortBy={sortBy} onSortChange={setSortBy} />
        <Compositions
          tracks={tracks}
          loading={loading}
          error={error}
          sortBy={sortBy}
          searchQuery={searchQuery}
        />
        <Recommended tracks={tracks} />
      </div>
    </section>
  );
}
