import { AnimatePresence, motion } from 'framer-motion';
import type { ITrack } from '@/types/Track';
import CompositionItem from '@/components/CompositionItem/CompositionItem';
import styles from './CompositionsList.module.css';

interface ICompositionsList {
  compositions: ITrack[];
}

export default function CompositionsList({ compositions }: ICompositionsList) {
  return (
    <ul className={styles.compositions__container}>
      <AnimatePresence mode="popLayout">
        {compositions.map((composition) => (
          <motion.li
            key={composition.id}
            style={{ listStyle: 'none' }}
            layout
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <CompositionItem composition={composition} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
