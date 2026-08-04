import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import CustomSelect from '../CustomSelect/CustomSelect';
import { usePlayer } from '../../hooks/usePlayer';
import { getTrackStreamUrl } from '../../utils/getTrackStreamUrl';
import type { SortBy } from '../../utils/sortTracks';
import styles from './Player.module.css';
import { useActions } from '../../hooks/useActions';

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'popular', label: 'popular' },
  { value: 'recent', label: 'recent' },
];

type PlayerProps = {
  sortBy?: SortBy | null;
  onSortChange?: (sortBy: SortBy) => void;
};

export default function Player({ sortBy = null, onSortChange }: PlayerProps) {
  const { currentTrack } = usePlayer();
  const { setPlaying } = useActions();

  const streamUrl = currentTrack
    ? getTrackStreamUrl(currentTrack.id)
    : undefined;

  return (
    <div className={styles.player__container}>
      {onSortChange && (
        <div className={styles.sort__player}>
          <span className={styles.sort__label}>Sort by</span>
          <CustomSelect
            options={SORT_OPTIONS}
            placeholder="Select Item"
            value={sortBy ?? ''}
            onChange={(value) => onSortChange(value as SortBy)}
          />
        </div>
      )}
      <div className={styles.composition}>
        <p className={styles.player__title}>
          {currentTrack
            ? `${currentTrack.title} — ${currentTrack.user.name}`
            : 'Select a track to listen to'}
        </p>
        <AudioPlayer
          className={styles.audioPlayer}
          src={streamUrl}
          layout="horizontal"
          showJumpControls={false}
          customAdditionalControls={[]}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
      </div>
    </div>
  );
}
