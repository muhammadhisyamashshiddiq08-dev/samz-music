import { demoSongs } from "@/data/demo";
import SongCard from "@/components/SongCard";

export default function Explore() {
  const genres = Array.from(new Set(demoSongs.map((s) => s.genre)));

  return (
    <div className="pt-6">
      <h1 className="text-2xl font-bold mb-6">Jelajahi Genre</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
        {genres.map((g) => (
          <div key={g} className="bg-gradient-to-br from-neon/20 to-card rounded-xl p-6 h-32 flex items-end">
            <span className="text-xl font-bold">{g}</span>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-4">Semua Lagu</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {demoSongs.map((s) => <SongCard key={s.id} song={s} queue={demoSongs} />)}
      </div>
    </div>
  );
}