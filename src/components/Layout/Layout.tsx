import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import styles from './Layout.module.css';

type LayoutBodyProps = {
  children: React.ReactNode;
};

export default function LayoutBody({ children }: LayoutBodyProps) {
  return (
    <>
      <div className={styles.layout__body}>
        <Header />
        <main className={styles.layout__content}>{children}</main>
      </div>
      <Footer />
    </>
  );
}
