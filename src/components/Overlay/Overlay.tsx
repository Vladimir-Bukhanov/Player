import { useDialogContext } from '@/hooks/useDialog';
import Navbar from '@/components/Navbar/Navbar';
import styles from './Overlay.module.css';

export default function Overlay() {
  const { isOpen } = useDialogContext();

  return (
    <dialog open={isOpen} className={styles.mobileOverlay}>
      <div className={styles.mobileOverlay__body}>
        <Navbar />
      </div>
    </dialog>
  );
}
