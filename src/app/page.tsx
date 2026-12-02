"use client";

import { demoSongs, demoPlaylists } from "@/data/demo";
import SectionRow from "@/components/SectionRow";
import { usePlayer } from "@/context/PlayerContext";
import { Play } from "lucide-react";

export default function Home() {
  const { playSong } = usePlayer();
  const featured = demoSongs[0];

  return (
    <div className="pt-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl mb-10 p-6 md:p-12 bg-gradient-to-br from-neon/20 via-card to-black">
        <div className="relative z-10 max-w-xl">
          <p className="text-neon text-xs uppercase tracking-widest mb-2">Featured</p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">{featured.title}</h1>
          <p className="text-muted mb-6">{featured.artist} · {featured.album}</p>
          <button
            onClick={() => playSong(featured, demoSongs)}
            className="flex items-center gap-2 bg-neon text-black font-bold px-6 py-3 rounded-full hover:bg-neonDark transition-colors"
          >
            <Play size={20} /> Putar Sekarang
          </button>
        </div>
        <img
          src={featured.cover} alt=""
          className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-30 md:opacity-60"
        />
      </section>

      <SectionRow title="Lagu Terbaru" songs={demoSongs} />
      <SectionRow title="Trending" songs={[...demoSongs].reverse()} />

      {/* Playlist */}
      <section className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold mb-4">Playlist Pilihan</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {demoPlaylists.map((p) => (
            <div key={p.id} className="bg-card hover:bg-cardHover rounded-xl p-3 transition-colors">
              <img src={p.cover} alt="" className="aspect-square w-full object-cover rounded-lg mb-3" />
              <p className="font-semibold text-sm">{p.name}</p>
              <p className="text-xs text-muted">{p.songCount} lagu</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}