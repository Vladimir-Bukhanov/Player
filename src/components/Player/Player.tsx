import styles from './Player.module.css';

export default function Player() {
  return (
    <div className={styles.player__container}>
      <div className={styles.sort__player}>
        <label htmlFor="player">Sort by</label>
        <select id="player">
          <option value="" disabled selected hidden>
            Select Item
          </option>
          <option value="popular">popular</option>
          <option value="recent">recent</option>
        </select>
      </div>
      <p className={styles.player__title}>Select a track to listen to</p>
      <audio controls>
        <source src="song.mp3" type="audio/mpeg" />
        <source src="song.ogg" type="audio/ogg" />
        <source src="song.wav" type="audio/wav" />
      </audio>
    </div>
  );
}
