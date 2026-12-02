"use client";

import { Song } from "@/types";
import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause } from "lucide-react";

export default function SongCard({ song, queue }: { song: Song; queue?: Song[] }) {
  const { playSong, current, isPlaying, togglePlay } = usePlayer();
  const active = current?.id === song.id;

  const handle = () => {
    if (active) togglePlay();
    else playSong(song, queue);
  };

  return (
    <button
      onClick={handle}
      className="group text-left bg-card hover:bg-cardHover rounded-xl p-3 transition-colors w-full"
    >
      <div className="relative aspect-square rounded-lg overflow-hidden mb-3">
        <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${active && isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
          <div className="bg-neon rounded-full p-3">
            {active && isPlaying ? <Pause size={20} className="text-black" /> : <Play size={20} className="text-black" />}
          </div>
        </div>
      </div>
      <p className="text-sm font-semibold truncate">{song.title}</p>
      <p className="text-xs text-muted truncate">{song.artist}</p>
    </button>
  );
}