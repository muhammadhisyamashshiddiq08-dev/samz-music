"use client";

import { usePlayer } from "@/context/PlayerContext";
import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat,
  Volume2, Heart,
} from "lucide-react";

const fmt = (s: number) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
};

export default function Player() {
  const {
    current, isPlaying, togglePlay, next, prev, progress, duration,
    volume, setVolume, seek, shuffle, toggleShuffle, repeat, toggleRepeat,
  } = usePlayer();

  if (!current) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-lg border-t border-white/10 px-4 py-3">
      <div className="max-w-screen-2xl mx-auto flex items-center gap-4">
        {/* Info */}
        <div className="flex items-center gap-3 w-1/3 min-w-0">
          <img src={current.cover} alt="" className="w-12 h-12 rounded object-cover" />
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{current.title}</p>
            <p className="text-xs text-muted truncate">{current.artist}</p>
          </div>
          <button className="text-muted hover:text-neon ml-2 hidden sm:block" title="Favorit">
            <Heart size={18} />
          </button>
        </div>

        {/* Kontrol */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="flex items-center gap-3">
            <button onClick={toggleShuffle} className={shuffle ? "text-neon" : "text-muted hover:text-white"}>
              <Shuffle size={18} />
            </button>
            <button onClick={prev} className="text-white hover:text-neon"><SkipBack size={20} /></button>
            <button
              onClick={togglePlay}
              className="bg-neon text-black rounded-full p-2 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button onClick={next} className="text-white hover:text-neon"><SkipForward size={20} /></button>
            <button onClick={toggleRepeat} className={repeat !== "off" ? "text-neon" : "text-muted hover:text-white"}>
              <Repeat size={18} />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 w-full max-w-lg">
            <span className="text-[10px] text-muted w-8 text-right">{fmt(progress)}</span>
            <input
              type="range" min={0} max={duration || 0} value={progress}
              onChange={(e) => seek(Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-[10px] text-muted w-8">{fmt(duration)}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden md:flex items-center gap-2 w-1/3 justify-end">
          <Volume2 size={18} className="text-muted" />
          <input
            type="range" min={0} max={1} step={0.01} value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24"
          />
        </div>
      </div>
    </div>
  );
}