import { Song } from "@/types";
import SongCard from "./SongCard";

export default function SectionRow({ title, songs }: { title: string; songs: Song[] }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
        {songs.map((s) => <SongCard key={s.id} song={s} queue={songs} />)}
      </div>
    </section>
  );
}