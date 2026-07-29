import Navbar from '../Navbar/Navbar';
import styles from './Overlay.module.css';

export default function Overlay() {
  return (
    <dialog open className={styles.mobileOverlay}>
      <div className={styles.mobileOverlay__body}>
        <Navbar />
      </div>
    </dialog>
  );
}
