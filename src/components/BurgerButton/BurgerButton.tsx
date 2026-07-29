import { useDialogContext } from '../../hooks/useDialog';
import styles from './BurgerButton.module.css';

export default function BurgerButton() {
  const { isOpen, openDialog } = useDialogContext();

  return (
    <button
      onClick={openDialog}
      className={
        isOpen
          ? `${styles.burger__button} ${styles.isActive}`
          : styles.burger__button
      }
    >
      <span></span>
    </button>
  );
}
