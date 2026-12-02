"use client";

import {
  createContext, useContext, useEffect, useRef,
  useState, ReactNode, useCallback,
} from "react";
import { Song } from "@/types";

type PlayerCtx = {
  current: Song | null;
  queue: Song[];
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: "off" | "one" | "all";
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (t: number) => void;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (song: Song) => void;
};

const Ctx = createContext<PlayerCtx | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState<Song | null>(null);
  const [queue, setQueue] = useState<Song[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<"off" | "one" | "all">("off");

  // Inisialisasi audio sekali
  useEffect(() => {
    const a = new Audio();
    audioRef.current = a;
    a.volume = volume;

    const onTime = () => setProgress(a.currentTime);
    const onMeta = () => setDuration(a.duration || 0);
    const onEnd = () => handleNext();
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);

    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
      a.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playSong = useCallback((song: Song, q?: Song[]) => {
    if (q) setQueue(q);
    setCurrent(song);
    if (audioRef.current) {
      audioRef.current.src = song.audioUrl;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = useCallback(() => {
    const a = audioRef.current;
    if (!a || !current) return;
    if (isPlaying) { a.pause(); setIsPlaying(false); }
    else { a.play().then(() => setIsPlaying(true)).catch(() => {}); }
  }, [isPlaying, current]);

  const handleNext = useCallback(() => {
    if (!current) return;
    if (repeat === "one" && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      return;
    }
    const list = queue.length ? queue : [];
    if (!list.length) return;
    const idx = list.findIndex((s) => s.id === current.id);
    let nextIdx: number;
    if (shuffle) nextIdx = Math.floor(Math.random() * list.length);
    else nextIdx = (idx + 1) % list.length;
    playSong(list[nextIdx], list);
  }, [current, queue, shuffle, repeat, playSong]);

  const next = useCallback(() => handleNext(), [handleNext]);

  const prev = useCallback(() => {
    if (!current || !queue.length) return;
    const idx = queue.findIndex((s) => s.id === current.id);
    const prevIdx = (idx - 1 + queue.length) % queue.length;
    playSong(queue[prevIdx], queue);
  }, [current, queue, playSong]);

  const seek = (t: number) => {
    if (audioRef.current) { audioRef.current.currentTime = t; setProgress(t); }
  };

  const setVolume = (v: number) => {
    setVolumeState(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const addToQueue = (song: Song) => setQueue((q) => [...q, song]);

  return (
    <Ctx.Provider value={{
      current, queue, isPlaying, progress, duration, volume, shuffle, repeat,
      playSong, togglePlay, next, prev, seek, setVolume,
      toggleShuffle: () => setShuffle((s) => !s),
      toggleRepeat: () => setRepeat((r) => r === "off" ? "all" : r === "all" ? "one" : "off"),
      addToQueue,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePlayer must be inside PlayerProvider");
  return ctx;
}