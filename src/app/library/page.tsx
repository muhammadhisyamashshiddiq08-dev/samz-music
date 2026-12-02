import { demoSongs, demoPlaylists } from "@/data/demo";

export default function Library() {
  return (
    <div className="pt-6">
      <h1 className="text-2xl font-bold mb-6">Koleksi Saya</h1>

      <h2 className="text-xl font-bold mb-4">Playlist</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
        {demoPlaylists.map((p) => (
          <div key={p.id} className="bg-card rounded-xl p-3">
            <img src={p.cover} alt="" className="aspect-square w-full object-cover rounded-lg mb-3" />
            <p className="font-semibold text-sm">{p.name}</p>
            <p className="text-xs text-muted">{p.songCount} lagu</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-4">Lagu Favorit</h2>
      <div className="space-y-2">
        {demoSongs.slice(0, 4).map((s) => (
          <div key={s.id} className="flex items-center gap-3 bg-card p-2 rounded-lg">
            <img src={s.cover} alt="" className="w-10 h-10 rounded object-cover" />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{s.title}</p>
              <p className="text-xs text-muted truncate">{s.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}