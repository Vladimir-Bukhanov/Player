import SearchTerm from '../SearchTerm/SearchTerm';
import styles from './MainContent.module.css';

export default function MainContent() {
  return (
    <div className={styles.mainContent__container}>
      <SearchTerm />
    </div>
  );
}
