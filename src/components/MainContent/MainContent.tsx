import { useState } from 'react';
import type { SortBy } from '../../utils/sortTracks';
import Compositions from '../Compositions/Compositions';
import Player from '../Player/Player';
import SearchTerm from '../SearchTerm/SearchTerm';
import styles from './MainContent.module.css';

export default function MainContent() {
  const [sortBy, setSortBy] = useState<SortBy | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm />
        <Player sortBy={sortBy} onSortChange={setSortBy} />
        <Compositions sortBy={sortBy} />
      </div>
    </section>
  );
}
