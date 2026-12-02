import { Song, Playlist } from "@/types";

const covers = [
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop",
];

const audio = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;

export const demoSongs: Song[] = [
  { id: "1", title: "Neon Nights", artist: "Synthwave Kid", album: "Midnight Drive", cover: covers[0], audioUrl: audio(1), duration: 372, genre: "Electronic" },
  { id: "2", title: "Golden Hour", artist: "Aurora Bloom", album: "Dawn", cover: covers[1], audioUrl: audio(2), duration: 425, genre: "Pop" },
  { id: "3", title: "Echoes", artist: "Luna Wave", album: "Reflections", cover: covers[2], audioUrl: audio(3), duration: 341, genre: "Indie" },
  { id: "4", title: "City Lights", artist: "The Midnight", album: "Skyline", cover: covers[3], audioUrl: audio(4), duration: 298, genre: "Rock" },
  { id: "5", title: "Deep Blue", artist: "Ocean Echo", album: "Tides", cover: covers[4], audioUrl: audio(5), duration: 460, genre: "Chill" },
  { id: "6", title: "Firestarter", artist: "Blaze", album: "Ignite", cover: covers[5], audioUrl: audio(6), duration: 312, genre: "Hip-Hop" },
];

export const demoPlaylists: Playlist[] = [
  { id: "p1", name: "Daily Mix 1", cover: covers[0], songCount: 25 },
  { id: "p2", name: "Chill Vibes", cover: covers[4], songCount: 40 },
  { id: "p3", name: "Workout Beats", cover: covers[5], songCount: 18 },
  { id: "p4", name: "Late Night Drive", cover: covers[3], songCount: 32 },
];