import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FavoritesPage from './pages/FavoritesPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

export default function App() {
  throw new Error('Test ErrorBoundary');

  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/favorites" element={<FavoritesPage />}></Route>
      <Route path="*" element={<NotFoundPage />}></Route>
    </Routes>
  );
}
