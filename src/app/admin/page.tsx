"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return alert("Supabase belum terhubung!");
    if (!coverFile || !audioFile) return alert("Pilih cover dan file MP3!");
    
    setLoading(true);
    setMessage("");

    try {
      // 1. Upload Cover ke Supabase Storage
      const coverName = `${Date.now()}-${coverFile.name}`;
      const { error: coverError } = await supabase.storage
        .from("covers")
        .upload(coverName, coverFile);
      if (coverError) throw coverError;
      const coverUrl = supabase.storage.from("covers").getPublicUrl(coverName).data.publicUrl;

      // 2. Upload Audio ke Supabase Storage
      const audioName = `${Date.now()}-${audioFile.name}`;
      const { error: audioError } = await supabase.storage
        .from("audio")
        .upload(audioName, audioFile);
      if (audioError) throw audioError;
      const audioUrl = supabase.storage.from("audio").getPublicUrl(audioName).data.publicUrl;

      // 3. Simpan data ke Tabel 'songs' di Database
      const { error: dbError } = await supabase.from("songs").insert([
        {
          title,
          genre,
          cover_url: coverUrl,
          audio_url: audioUrl,
          duration: 180, // Dummy durasi
        },
      ]);
      if (dbError) throw dbError;

      setMessage("Berhasil! Lagu ditambahkan ke database.");
      setTitle(""); setArtist(""); setGenre(""); setCoverFile(null); setAudioFile(null);
    } catch (err: any) {
      setMessage(`Gagal: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Tambah Lagu Baru</h1>
      
      {message && <div className="bg-neon/20 text-neon p-3 rounded mb-4">{message}</div>}

      <form onSubmit={handleSubmit} className="space-y-4 bg-card p-6 rounded-xl">
        <div>
          <label className="block text-sm text-muted mb-1">Judul Lagu</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Nama Artis</label>
          <input required value={artist} onChange={(e) => setArtist(e.target.value)} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Genre</label>
          <input required value={genre} onChange={(e) => setGenre(e.target.value)} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">File Cover (JPG/PNG)</label>
          <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} className="w-full text-sm text-muted" />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">File Audio (MP3)</label>
          <input type="file" accept="audio/mpeg" onChange={(e) => setAudioFile(e.target.files?.[0] || null)} className="w-full text-sm text-muted" />
        </div>
        <button disabled={loading} type="submit" className="w-full bg-neon text-black font-bold py-3 rounded-lg hover:bg-neonDark disabled:opacity-50">
          {loading ? "Mengunggah..." : "Simpan Lagu"}
        </button>
      </form>
    </div>
  );
}