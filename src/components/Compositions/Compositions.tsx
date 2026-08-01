import { useState } from 'react';
import type { ITrack } from '../../types/Track';
import { filterTracks } from '../../utils/filterTracks';
import { sortTracks, type SortBy } from '../../utils/sortTracks';
import CompositionsList from '../CompositionsList/CompositionsList';
import PaginationButtons from '../PaginationButtons/PaginationButtons';
import styles from './Compositions.module.css';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

const PAGE_SIZE = 8;

type CompositionsProps = {
  tracks: ITrack[];
  loading?: boolean;
  error?: string | null;
  sortBy?: SortBy | null;
  searchQuery?: string;
  title?: string;
  emptyMessage?: string;
};

export default function Compositions({
  tracks,
  loading = false,
  error = null,
  sortBy = null,
  searchQuery = '',
  title = 'Search results',
  emptyMessage = 'Not Found',
}: CompositionsProps) {
  const [page, setPage] = useState(0);
  const [prevSortBy, setPrevSortBy] = useState(sortBy);
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);

  if (sortBy !== prevSortBy) {
    setPrevSortBy(sortBy);
    setPage(0);
  }

  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setPage(0);
  }

  const filteredTracks = filterTracks(tracks, searchQuery);
  const sortedTracks = sortBy
    ? sortTracks(filteredTracks, sortBy)
    : filteredTracks;

  const totalPages = Math.ceil(sortedTracks.length / PAGE_SIZE);
  const maxPage = Math.max(totalPages - 1, 0);

  if (page > maxPage) {
    setPage(maxPage);
  }

  const currentPage = Math.min(page, maxPage);
  const pageTracks = sortedTracks.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE,
  );

  const goPrev = () => setPage((current) => Math.max(current - 1, 0));
  const goNext = () => setPage((current) => Math.min(current + 1, maxPage));

  return (
    <section className={styles.compositions}>
      <p className={styles.compositions__title}>{title}</p>
      {error && <ErrorMessage message={error} />}

      <div className={styles.compositions__content}>
        <div
          className={
            loading || (!error && sortedTracks.length === 0)
              ? `${styles.compositions__list} ${styles.compositions__list_centered}`
              : styles.compositions__list
          }
        >
          {loading ? (
            <Loader />
          ) : !error && sortedTracks.length === 0 ? (
            <h1 className={styles.empty}>{emptyMessage}</h1>
          ) : (
            !error && (
              <div className={styles.compositions__stack}>
                <CompositionsList compositions={pageTracks} />
                <PaginationButtons
                  onPrev={goPrev}
                  onNext={goNext}
                  hasPrev={currentPage > 0}
                  hasNext={currentPage < totalPages - 1}
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
