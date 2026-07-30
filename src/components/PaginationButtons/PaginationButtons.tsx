import styles from './PaginationButtons.module.css';

export default function PaginationButton() {
  return (
    <div className={styles.pagination__container}>
      <button className={`${styles.btn} ${styles.active}`}>Prev</button>
      <button className={`${styles.btn} ${styles.active}`}>Next</button>
    </div>
  );
}
