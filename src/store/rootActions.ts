import { actions as favoritesActions } from './favorites/favorites.slice';
import { actions as playerActions } from './player/player.slice';

export const rootActions = {
  ...favoritesActions,
  ...playerActions,
};
