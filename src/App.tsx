import Header from './components/Header/Header';
import LiveMusic from './components/LiveMusic/LiveMusic';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.content}>
        <LiveMusic />
      </main>
    </div>
  );
}
