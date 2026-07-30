import styles from './PaginationButtons.module.css';

interface IPaginationBtn {
  isActive: boolean;
}

export default function PaginationButton({ isActive }: IPaginationBtn) {
  return (
    <div className={styles.pagination__container}>
      <button
        disabled={!isActive}
        className={
          isActive ? `${styles.btn} ${styles.active}` : `${styles.btn}`
        }
      >
        Prev
      </button>
      <button
        disabled={!isActive}
        className={
          isActive ? `${styles.btn} ${styles.active}` : `${styles.btn}`
        }
      >
        Next
      </button>
    </div>
  );
}
