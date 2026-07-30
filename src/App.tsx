import Header from './components/Header/Header';
import LiveMusic from './components/LiveMusic/LiveMusic';
import styles from './App.module.css';
import MainContent from './components/MainContent/MainContent';

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.content}>
        <LiveMusic />
        <MainContent />
      </main>
    </div>
  );
}
