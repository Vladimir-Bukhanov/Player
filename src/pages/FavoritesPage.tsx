import { useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import Compositions from '../components/Compositions/Compositions';
import compositionsStyles from '../components/Compositions/Compositions.module.css';
import Layout from '../components/Layout/Layout';
import LiveMusic from '../components/LiveMusic/LiveMusic';
import Player from '../components/Player/Player';
import SearchTerm from '../components/SearchTerm/SearchTerm';
import styles from '../components/MainContent/MainContent.module.css';

export default function FavoritesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const favoriteTracks = useFavorites();

  return (
    <Layout
      children={
        <>
          <LiveMusic />
          <section className={styles.mainContent__section}>
            {favoriteTracks.length === 0 ? (
              <div
                className={`${styles.mainContent__container} ${styles.mainContent__container_empty}`}
              >
                <h1 className={compositionsStyles.empty}>
                  No favorites tracks
                </h1>
              </div>
            ) : (
              <div className={styles.mainContent__container}>
                <SearchTerm value={searchQuery} onChange={setSearchQuery} />
                <Player />
                <Compositions
                  tracks={favoriteTracks}
                  searchQuery={searchQuery}
                  title="Your Favorites"
                />
              </div>
            )}
          </section>
        </>
      }
    />
  );
}
