import LayoutBody from '../components/Layout/Layout';
import LiveMusic from '../components/LiveMusic/LiveMusic';

export default function NotFoundPage() {
  return (
    <LayoutBody
      children={
        <>
          <LiveMusic></LiveMusic>
          <h1>Page not found</h1>
        </>
      }
    />
  );
}
