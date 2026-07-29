import logo from '../../assets/logo.svg';
import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <a href="#" className={styles.logo}>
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
          <nav className={styles.navbar}>
            <p className={styles.header__title}>Discover</p>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navbar__link} ${styles.activeLink}`
                  : styles.navbar__link
              }
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.6999 5.68324L11.8999 2.32491C10.5915 1.40824 8.5832 1.45824 7.32487 2.43324L3.14987 5.69157C2.31654 6.34157 1.6582 7.67491 1.6582 8.72491V14.4749C1.6582 16.5999 3.3832 18.3332 5.5082 18.3332H14.4915C16.6165 18.3332 18.3415 16.6082 18.3415 14.4832V8.83324C18.3415 7.70824 17.6165 6.32491 16.6999 5.68324ZM10.6249 14.9999C10.6249 15.3416 10.3415 15.6249 9.99987 15.6249C9.6582 15.6249 9.37487 15.3416 9.37487 14.9999V12.4999C9.37487 12.1582 9.6582 11.8749 9.99987 11.8749C10.3415 11.8749 10.6249 12.1582 10.6249 12.4999V14.9999Z"
                  fill="white"
                />
              </svg>
              <span>Home</span>
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navbar__link} ${styles.activeLink}`
                  : styles.navbar__link
              }
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 15.8334C12.7583 15.8334 15 13.5917 15 10.8334V6.66675C15 3.90841 12.7583 1.66675 10 1.66675C7.24167 1.66675 5 3.90841 5 6.66675V10.8334C5 13.5917 7.24167 15.8334 10 15.8334Z"
                  stroke="#6E6E6E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.5 9.16675V10.8334C2.5 14.9751 5.85833 18.3334 10 18.3334C14.1417 18.3334 17.5 14.9751 17.5 10.8334V9.16675"
                  stroke="#6E6E6E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.5918 6.2334C9.07513 5.69173 10.6918 5.69173 12.1751 6.2334"
                  stroke="#898989"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.35742 8.73335C9.35742 8.45835 10.4158 8.45835 11.4158 8.73335"
                  stroke="#898989"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Your favorites</span>
            </NavLink>
          </nav>
        </div>
        <button className={styles.burger__button}></button>
      </div>
    </header>
  );
}
