import { useState } from 'react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useFetchTracks } from '@/hooks/useFetchTracks';

import Compositions from '@/components/Compositions/Compositions';
import Player from '@/components/Player/Player';
import Recommended from '@/components/Recommended/Recommended';
import SearchTerm from '@/components/SearchTerm/SearchTerm';
import styles from './MainContent.module.css';
import type { SortBy } from '@/types/SortBy';

export default function MainContent() {
  const [sortBy, setSortBy] = useState<SortBy | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage] = useState(0);

  const searchQuery = useDebouncedValue(searchInput);

  const { tracks, loading, error, hasNext } = useFetchTracks(
    searchQuery,
    sortBy,
    page,
  );

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(0);
  };

  const handleSortChange = (value: SortBy) => {
    setSortBy(value);
    setPage(0);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    document.getElementById('compositions')?.scrollIntoView({ block: 'start' });
  };

  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm value={searchInput} onChange={handleSearchChange} />
        <Player sortBy={sortBy} onSortChange={handleSortChange} />
        <Compositions
          tracks={tracks}
          loading={loading}
          error={error}
          page={page}
          onPageChange={handlePageChange}
          hasNext={hasNext}
        />
        {!searchQuery.trim() && <Recommended />}
      </div>
    </section>
  );
}
