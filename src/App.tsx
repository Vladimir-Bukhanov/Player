import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import type { ReactNode } from 'react';
import { ROUTES } from './routes/routes';

type AppRoute = {
  path: string;
  element: ReactNode;
};

const routes: AppRoute[] = [
  { path: ROUTES.home, element: <HomePage /> },
  { path: ROUTES.favorites, element: <FavoritesPage /> },
  { path: ROUTES.notFound, element: <NotFoundPage /> },
];

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
    </>
  );
}
