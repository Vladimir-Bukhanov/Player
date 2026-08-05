import { FavoriteIcon } from '@/components/FavoriteIcon';
import { HomeIcon } from '@/components/HomeIcon';
import { ROUTES } from './routes';

export const navRoutes = [
  {
    path: ROUTES.home,
    label: 'Home',
    Icon: HomeIcon,
    iconClassName: 'iconFill' as const,
  },
  {
    path: ROUTES.favorites,
    label: 'Your favorites',
    Icon: FavoriteIcon,
    iconClassName: undefined,
  },
] as const;
