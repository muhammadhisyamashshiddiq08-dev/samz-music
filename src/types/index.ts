export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  audioUrl: string;
  duration: number; // detik
  genre: string;
};

export type Playlist = {
  id: string;
  name: string;
  cover: string;
  songCount: number;
};