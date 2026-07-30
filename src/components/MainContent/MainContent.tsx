import Player from '../Player/Player';
import SearchTerm from '../SearchTerm/SearchTerm';
import styles from './MainContent.module.css';

export default function MainContent() {
  return (
    <section>
      <div className={styles.mainContent__container}>
        <SearchTerm />
        <Player />
      </div>
    </section>
  );
}
