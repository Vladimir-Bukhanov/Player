import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';
import { useDialogContext } from '@/hooks/useDialog';
import { navRoutes } from '@/routes/navRoutes';

export default function Navbar() {
  const { isOpen, closeDialog } = useDialogContext();

  return (
    <nav
      className={isOpen ? `${styles.navbar} ${styles.mobile}` : styles.navbar}
    >
      <p className={styles.navbar__text}>Discover</p>
      {navRoutes.map(({ path, label, Icon, iconClassName }) => (
        <NavLink
          key={path}
          to={path}
          onClick={closeDialog}
          className={({ isActive }) =>
            isActive
              ? `${styles.navbar__link} ${styles.activeLink}`
              : styles.navbar__link
          }
        >
          <Icon
            className={
              iconClassName
                ? `${styles.icon} ${styles[iconClassName]}`
                : styles.icon
            }
          />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
