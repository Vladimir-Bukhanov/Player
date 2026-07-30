import { useDialogContext } from '../../hooks/useDialog';
import styles from './BurgerButton.module.css';

export default function BurgerButton() {
  const { isOpen, openDialog, closeDialog } = useDialogContext();

  return (
    <button
      type="button"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      onClick={isOpen ? closeDialog : openDialog}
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
