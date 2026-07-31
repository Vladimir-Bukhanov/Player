import styles from './Recommended.module.css';

export default function Recommended() {
  return (
    <section className={styles.recommended}>
      <p className={styles.recommended__title}>Search results</p>
      <div className={styles.recommended__container}>
        <div className={styles.recommended__compositions}></div>
      </div>
    </section>
  );
}
