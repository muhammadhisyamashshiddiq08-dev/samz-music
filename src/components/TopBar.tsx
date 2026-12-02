"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, LogIn } from "lucide-react";
import { useState } from "react";

export default function TopBar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-30 backdrop-blur-lg bg-bg/70 border-b border-white/5 px-4 md:px-8 py-3 flex items-center gap-4">
      <form onSubmit={submit} className="flex-1 max-w-lg relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari lagu, artis, atau album..."
          className="w-full bg-card border border-white/10 rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:border-neon/50"
        />
      </form>

      <Link
        href="/login"
        className="flex items-center gap-2 bg-neon text-black font-semibold px-4 py-2 rounded-full text-sm hover:bg-neonDark transition-colors"
      >
        <LogIn size={16} /> Masuk
      </Link>
    </header>
  );
}