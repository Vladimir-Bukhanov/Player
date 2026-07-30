import styles from './LiveMusic.module.css';

export default function LiveMusic() {
  return (
    <section className={styles.liveMusic}>
      <div className={styles.liveMusic__inner}>
        <h1 className={styles.liveMusic__title}>live music</h1>
      </div>
    </section>
  );
}
