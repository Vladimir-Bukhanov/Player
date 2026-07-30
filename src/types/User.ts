export interface IUser {
  id: string;
  name: string;
  handle: string;
  profile_picture?: {
    '150x150': string;
  };
}
