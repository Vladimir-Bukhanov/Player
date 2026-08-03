import { useState } from 'react';
import type { ITrack } from '../../types/Track';
import styles from './CompositionItem.module.css';
import { usePlayer } from '../../hooks/usePlayer';
import play from '../../assets/play.png';
import { useActions } from '../../hooks/useActions';
import { useIsFavorite } from '../../hooks/useFavorites';

interface ICardItem {
  composition: ITrack;
  variant?: 'default' | 'recommended';
}

export default function CompositionItem({
  composition,
  variant = 'default',
}: ICardItem) {
  const { currentTrack, isPlaying } = usePlayer();
  const { playTrack, stopTrack } = useActions();
  const cover =
    composition.artwork?.['480x480'] ?? composition.artwork?.['150x150'];
  const [coverFailed, setCoverFailed] = useState(false);

  const isCurrentPlaying = isPlaying && currentTrack?.id === composition.id;
  const isFavorite = useIsFavorite(composition.id);
  const { toggleFavorites } = useActions();

  const showCover = Boolean(cover) && !coverFailed;

  return (
    <div
      className={
        variant === 'recommended'
          ? `${styles.composition__block} ${styles.composition__block_recommended}`
          : styles.composition__block
      }
    >
      <div className={styles.images__container}>
        {showCover ? (
          <img
            className={styles.composition__image}
            src={cover}
            alt={composition.title}
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <div className={styles.composition__imagePlaceholder} aria-hidden />
        )}
        <button
          type="button"
          className={
            isCurrentPlaying
              ? `${styles.play__btn} ${styles.play__btn_pause}`
              : styles.play__btn
          }
          aria-label={
            isCurrentPlaying
              ? `Stop ${composition.title}`
              : `Play ${composition.title}`
          }
          onClick={() =>
            isCurrentPlaying ? stopTrack() : playTrack(composition)
          }
        >
          {isCurrentPlaying ? (
            <>
              <svg
                className={styles.pauseIcon}
                width="4"
                height="14"
                viewBox="0 0 4 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <rect width="3.375" height="12" rx="1.6875" fill="#e6e2e2" />
              </svg>
              <svg
                className={styles.pauseIcon}
                width="4"
                height="14"
                viewBox="0 0 4 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <rect width="3.375" height="12" rx="1.6875" fill="#e6e2e2" />
              </svg>
            </>
          ) : (
            <img src={play} alt="" />
          )}
        </button>
      </div>
      <p className={styles.composition__title}>{composition.title}</p>
      <p className={styles.composition__author}>{composition.user.name}</p>
      <svg
        onClick={() => toggleFavorites(composition)}
        className={
          isFavorite
            ? `${styles.favoriteIcon} ${styles.favorite}`
            : styles.favoriteIcon
        }
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.7002 3.00024C12.2729 3.00034 13.4999 4.2221 13.5 5.79712C13.5 6.76256 13.0689 7.6811 12.207 8.73462C11.3397 9.79478 10.0889 10.9296 8.53418 12.3381L8.5332 12.3391L8 12.8235L7.4668 12.3391L7.46582 12.3381L6.35742 11.3303C5.3093 10.3671 4.44346 9.52971 3.79297 8.73462C2.93107 7.6811 2.5 6.76256 2.5 5.79712C2.50007 4.2221 3.72706 3.00035 5.2998 3.00024C6.1928 3.00024 7.05863 3.41779 7.62109 4.07251L8 4.51489L8.37891 4.07251C8.94137 3.41779 9.8072 3.00024 10.7002 3.00024Z"
          stroke="#6E6E6E"
        />
      </svg>
    </div>
  );
}
