"use client";

import { useEffect, useState } from "react";
import { demoSongs } from "@/data/demo";
import SongCard from "@/components/SongCard";
import { usePlayer } from "@/context/PlayerContext";
import { Play } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Song } from "@/types";

export default function Home() {
  const { playSong } = usePlayer();
  const [songs, setSongs] = useState<Song[]>(demoSongs);

  useEffect(() => {
    async function fetchSongs() {
      if (!supabase) return;
      const { data } = await supabase.from("songs").select("*");
      if (data && data.length > 0) {
        const formatted = data.map((s: any) => ({
          id: s.id,
          title: s.title,
          artist: "Artis Baru",
          album: "Single",
          cover: s.cover_url,
          audioUrl: s.audio_url,
          duration: s.duration,
          genre: s.genre,
        }));
        setSongs(formatted);
      }
    }
    fetchSongs();
  }, []);

  const featured = songs[0];

  return (
    <div className="pt-6">
      <section className="relative overflow-hidden rounded-2xl mb-10 p-6 md:p-12 bg-gradient-to-br from-neon/20 via-card to-black">
        <div className="relative z-10 max-w-xl">
          <p className="text-neon text-xs uppercase tracking-widest mb-2">Featured</p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">{featured?.title || "Belum ada lagu"}</h1>
          <p className="text-muted mb-6">{featured?.artist} · {featured?.album}</p>
          <button
            onClick={() => featured && playSong(featured, songs)}
            className="flex items-center gap-2 bg-neon text-black font-bold px-6 py-3 rounded-full hover:bg-neonDark"
          >
            <Play size={20} /> Putar Sekarang
          </button>
        </div>
        {featured && <img src={featured.cover} alt="" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-30 md:opacity-60" />}
      </section>

      <section className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold mb-4">Lagu Terbaru</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {songs.map((s) => <SongCard key={s.id} song={s} queue={songs} />)}
        </div>
      </section>
    </div>
  );
}