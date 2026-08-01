import Layout from '../components/Layout/Layout';
import LiveMusic from '../components/LiveMusic/LiveMusic';
import MainContent from '../components/MainContent/MainContent';

export default function HomePage() {
  return (
    <Layout
      children={
        <>
          <LiveMusic></LiveMusic>
          <MainContent></MainContent>
        </>
      }
    />
  );
}
