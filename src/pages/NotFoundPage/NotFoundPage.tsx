import Layout from '../../components/Layout/Layout';
import LiveMusic from '../../components/LiveMusic/LiveMusic';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <Layout
      children={
        <>
          <LiveMusic />
          <div className={styles.notFound}>
            <h1 className={styles.notFound__title}>Page not found</h1>
          </div>
        </>
      }
    />
  );
}
