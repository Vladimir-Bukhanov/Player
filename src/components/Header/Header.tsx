import logo from '@/assets/icons/logo.svg';
import BurgerButton from '@/components/BurgerButton/BurgerButton';
import Navbar from '@/components/Navbar/Navbar';
import Overlay from '@/components/Overlay/Overlay';
import styles from './Header.module.css';

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.header__inner}>
          <a href="#">
            <img
              className={styles.logo__image}
              src={logo}
              alt="Mondsenfy"
              width="174"
              height="44"
              loading="lazy"
            />
          </a>
          <div className={styles.header__main}>
            <Navbar />
          </div>
          <BurgerButton />
        </div>
      </header>
      <Overlay />
    </>
  );
}
