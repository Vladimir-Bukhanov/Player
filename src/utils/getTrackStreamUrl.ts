const APP_NAME = 'MyApp';

export const getTrackStreamUrl = (trackId: string) =>
  `https://api.audius.co/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`;
