import styles from './Loader.module.css';
import loaderDesktop from '../../assets/loader-desktop.png';
import loaderMobile from '../../assets/loader-mobile.png';

export default function Loader() {
  return (
    <div className={styles.loader} aria-label="Loading" role="status">
      <img
        className={`${styles.loader__image} ${styles.loader__image_desktop}`}
        src={loaderDesktop}
        alt=""
      />
      <img
        className={`${styles.loader__image} ${styles.loader__image_mobile}`}
        src={loaderMobile}
        alt=""
      />
    </div>
  );
}
