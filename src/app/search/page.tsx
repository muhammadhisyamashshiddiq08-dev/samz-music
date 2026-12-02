"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { demoSongs } from "@/data/demo";
import SongCard from "@/components/SongCard";

function SearchInner() {
  const params = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();

  const results = useMemo(() => {
    if (!q) return demoSongs;
    return demoSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.album.toLowerCase().includes(q) ||
        s.genre.toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div className="pt-6">
      <h1 className="text-2xl font-bold mb-1">
        {q ? `Hasil untuk "${q}"` : "Semua Lagu"}
      </h1>
      <p className="text-muted text-sm mb-6">{results.length} hasil</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {results.map((s) => <SongCard key={s.id} song={s} queue={results} />)}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <Suspense><SearchInner /></Suspense>;
}