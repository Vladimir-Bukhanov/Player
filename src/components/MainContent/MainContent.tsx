import { useState } from 'react';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { useFetchTracks } from '../../hooks/useFetchTracks';
import type { SortBy } from '../../utils/sortTracks';
import Compositions from '../Compositions/Compositions';
import Player from '../Player/Player';
import Recommended from '../Recommended/Recommended';
import SearchTerm from '../SearchTerm/SearchTerm';
import styles from './MainContent.module.css';

export default function MainContent() {
  const [sortBy, setSortBy] = useState<SortBy | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const searchQuery = useDebouncedValue(searchInput);
  const { tracks, loading, error } = useFetchTracks(searchQuery, sortBy);

  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm value={searchInput} onChange={setSearchInput} />
        <Player sortBy={sortBy} onSortChange={setSortBy} />
        <Compositions
          key={searchQuery}
          tracks={tracks}
          loading={loading}
          error={error}
          sortBy={sortBy}
        />
        {!searchQuery.trim() && <Recommended tracks={tracks} />}
      </div>
    </section>
  );
}
