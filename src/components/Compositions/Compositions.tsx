import type { ITrack } from '@/types/Track';
import CompositionsList from '@/components/CompositionsList/CompositionsList';
import PaginationButtons from '@/components/PaginationButtons/PaginationButtons';
import styles from './Compositions.module.css';
import Loader from '@/components/Loader/Loader';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';

type CompositionsProps = {
  tracks: ITrack[];
  loading?: boolean;
  error?: string | null;
  title?: string;
  emptyMessage?: string;
  page?: number;
  onPageChange?: (page: number) => void;
  hasNext?: boolean;
};

export default function Compositions({
  tracks,
  loading = false,
  error = null,
  title = 'Search results',
  emptyMessage = 'Not Found',
  page,
  onPageChange,
  hasNext = false,
}: CompositionsProps) {
  const showPagination = page !== undefined && onPageChange !== undefined;

  return (
    <section id="compositions" className={styles.compositions}>
      <p className={styles.compositions__title}>{title}</p>
      {error && <ErrorMessage message={error} />}

      <div className={styles.compositions__content}>
        <div
          className={
            loading || (!error && tracks.length === 0)
              ? `${styles.compositions__list} ${styles.compositions__list_centered}`
              : styles.compositions__list
          }
        >
          {loading ? (
            <Loader />
          ) : !error && tracks.length === 0 ? (
            <h1 className={styles.empty}>{emptyMessage}</h1>
          ) : (
            !error && (
              <div className={styles.compositions__stack}>
                <CompositionsList compositions={tracks} />
                {showPagination && (
                  <PaginationButtons
                    onPrev={() => onPageChange(Math.max(page - 1, 0))}
                    onNext={() => onPageChange(page + 1)}
                    hasPrev={page > 0}
                    hasNext={hasNext}
                  />
                )}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
