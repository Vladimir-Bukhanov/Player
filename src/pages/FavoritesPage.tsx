import Layout from '../components/Layout/Layout';
import LiveMusic from '../components/LiveMusic/LiveMusic';

export default function FavoritesPage() {
  return (
    <Layout
      children={
        <>
          <LiveMusic></LiveMusic>
          <h1>Favorites page</h1>
        </>
      }
    />
  );
}
