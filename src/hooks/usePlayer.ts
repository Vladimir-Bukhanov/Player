import { useTypedSelector } from './useTypedSelector';

export const usePlayer = () => useTypedSelector((state) => state.player);
