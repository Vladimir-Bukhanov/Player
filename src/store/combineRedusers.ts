import { combineReducers } from 'redux';
import { reducer as favoritesReducer } from './favorites/favorites.slice';
import { reducer as playerReducer } from './player/player.slice';

export const reducers = combineReducers({
  favorites: favoritesReducer,
  player: playerReducer,
});
