import CustomSelect from '../CustomSelect/CustomSelect';
import styles from './Player.module.css';

const SORT_OPTIONS = [
  { value: 'popular', label: 'popular' },
  { value: 'recent', label: 'recent' },
];

export default function Player() {
  return (
    <div className={styles.player__container}>
      <div className={styles.sort__player}>
        <span className={styles.sort__label}>Sort by</span>
        <CustomSelect options={SORT_OPTIONS} placeholder="Select Item" />
      </div>
      <div className={styles.composition}>
        <p className={styles.player__title}>Select a track to listen to</p>
        <audio controls>
          <source src="song.mp3" type="audio/mpeg" />
          <source src="song.ogg" type="audio/ogg" />
          <source src="song.wav" type="audio/wav" />
        </audio>
      </div>
    </div>
  );
}
