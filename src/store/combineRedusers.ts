import { combineReducers } from 'redux';
import { reducer as favoritesReducer } from './favorites/favorites.slice';

export const reducers = combineReducers({
  favorites: favoritesReducer,
});
