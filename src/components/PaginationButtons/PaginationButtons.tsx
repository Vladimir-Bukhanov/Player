import styles from './PaginationButtons.module.css';

type PaginationButtonsProps = {
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
};

export default function PaginationButtons({
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: PaginationButtonsProps) {
  return (
    <div className={styles.pagination__container}>
      <button
        type="button"
        className={hasPrev ? `${styles.btn} ${styles.active}` : styles.btn}
        onClick={onPrev}
        disabled={!hasPrev}
      >
        Prev
      </button>
      <button
        type="button"
        className={hasNext ? `${styles.btn} ${styles.active}` : styles.btn}
        onClick={onNext}
        disabled={!hasNext}
      >
        Next
      </button>
    </div>
  );
}
