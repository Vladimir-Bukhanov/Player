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

  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [prevSortBy, setPrevSortBy] = useState(sortBy);

  if (searchQuery !== prevSearchQuery || sortBy !== prevSortBy) {
    setPrevSearchQuery(searchQuery);
    setPrevSortBy(sortBy);
    setPage(0);
  }

  const { tracks, loading, error, hasNext } = useFetchTracks(
    searchQuery,
    sortBy,
    page,
  );

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    document
      .getElementById('compositions')
      ?.scrollIntoView({ block: 'start' });
  };

  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm value={searchInput} onChange={setSearchInput} />
        <Player sortBy={sortBy} onSortChange={setSortBy} />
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
