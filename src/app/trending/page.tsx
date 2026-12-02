import { demoSongs } from "@/data/demo";
import SongCard from "@/components/SongCard";

export default function Trending() {
  const list = [...demoSongs].reverse();
  return (
    <div className="pt-6">
      <h1 className="text-2xl font-bold mb-1">Trending 🔥</h1>
      <p className="text-muted text-sm mb-6">Lagu paling populer minggu ini</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {list.map((s) => <SongCard key={s.id} song={s} queue={list} />)}
      </div>
    </div>
  );
}