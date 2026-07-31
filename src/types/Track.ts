import type { IUser } from './User';

export interface ITrack {
  id: string;
  title: string;
  description: string | null;
  genre: string;
  mood: string | null;
  duration: number;
  artwork: {
    '150x150': string;
    '480x480': string;
  } | null;
  user: IUser;
  play_count: number;
  release_date: string | null;
}
