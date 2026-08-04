import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import type { ReactNode } from 'react';

type AppRoute = {
  path: string;
  element: ReactNode;
};

const routes: AppRoute[] = [
  { path: '/', element: <HomePage /> },
  { path: '/favorites', element: <FavoritesPage /> },
  { path: '*', element: <NotFoundPage /> },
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
