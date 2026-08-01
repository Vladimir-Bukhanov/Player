import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import styles from './Layout.module.css';

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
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
