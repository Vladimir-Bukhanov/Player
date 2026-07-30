import type { ITrack } from '../../types/Track';
import CompositionItem from '../CompositionItem/CompositionItem';
import styles from './CompositionsList.module.css';

interface ICompositionsList {
  compositions: ITrack[];
}

export default function CompositionsList({ compositions }: ICompositionsList) {
  if (compositions && compositions.length === 0) {
    return <p>Not Found</p>;
  }

  return (
    <div className={styles.compositions__container}>
      {compositions.map((composition) => (
        <CompositionItem key={composition.id} composition={composition} />
      ))}
    </div>
  );
}
