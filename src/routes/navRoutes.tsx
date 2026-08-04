import { FavoriteIcon } from '@/components/FavoriteIcon';
import { HomeIcon } from '@/components/HomeIcon';

export const navRoutes = [
  {
    path: '/',
    label: 'Home',
    Icon: HomeIcon,
    iconClassName: 'iconFill' as const,
  },
  {
    path: '/favorites',
    label: 'Your favorites',
    Icon: FavoriteIcon,
    iconClassName: undefined,
  },
] as const;
