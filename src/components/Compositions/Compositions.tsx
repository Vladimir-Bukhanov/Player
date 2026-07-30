import styles from './Compositions.module.css';

export default function Compositions() {
  return (
    <section className={styles.compositions}>
      <p className={styles.compositions__title}>Search results</p>
      <div className={styles.compositions__container}></div>
    </section>
  );
}
