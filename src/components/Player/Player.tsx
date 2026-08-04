import { useEffect, useRef } from 'react';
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
  const { currentTrack, isPlaying } = usePlayer();
  const { setPlaying } = useActions();
  const playerRef = useRef<AudioPlayer>(null);
  const ignoreEventsRef = useRef(false);

  const streamUrl = currentTrack
    ? getTrackStreamUrl(currentTrack.id)
    : undefined;

  useEffect(() => {
    const audio = playerRef.current?.audio.current;
    if (!audio || !streamUrl) return;
    audio.load();
  }, [streamUrl]);

  useEffect(() => {
    const audio = playerRef.current?.audio.current;
    if (!audio) return;

    ignoreEventsRef.current = true;

    if (isPlaying && streamUrl) {
      void audio.play().finally(() => {
        ignoreEventsRef.current = false;
      });
    } else {
      audio.pause();
      ignoreEventsRef.current = false;
    }
  }, [isPlaying, streamUrl]);

  const syncPlaying = (playing: boolean) => {
    if (ignoreEventsRef.current) return;
    setPlaying(playing);
  };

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
            ? `${currentTrack.title}`
            : 'Select a track to listen to'}
        </p>
        <AudioPlayer
          ref={playerRef}
          className={styles.audioPlayer}
          src={streamUrl}
          layout="horizontal"
          showJumpControls={false}
          customAdditionalControls={[]}
          autoPlayAfterSrcChange={false}
          onPlay={() => syncPlaying(true)}
          onPause={() => syncPlaying(false)}
          onEnded={() => syncPlaying(false)}
        />
      </div>
    </div>
  );
}
