"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home, Search, Compass, TrendingUp, Heart, ListMusic,
  Disc3, Users, History, User, Shield,
} from "lucide-react";

const menu = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Cari Musik", href: "/search", icon: Search },
  { label: "Jelajahi", href: "/explore", icon: Compass },
  { label: "Trending", href: "/trending", icon: TrendingUp },
];

const collection = [
  { label: "Lagu Favorit", href: "/library?tab=fav", icon: Heart },
  { label: "Playlist Saya", href: "/library", icon: ListMusic },
  { label: "Album", href: "/explore", icon: Disc3 },
  { label: "Artis", href: "/explore", icon: Users },
  { label: "Riwayat", href: "/library?tab=history", icon: History },
];

const account = [
  { label: "Profil", href: "/login", icon: User },
  { label: "Dashboard Admin", href: "/admin", icon: Shield },
];

export default function Sidebar() {
  const path = usePathname();

  const Item = ({ href, label, Icon }: any) => {
    const active = path === href;
    return (
      <Link
        href={href}
        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
          active
            ? "bg-neon/10 text-neon"
            : "text-muted hover:text-white hover:bg-card"
        }`}
      >
        <Icon size={18} />
        {label}
      </Link>
    );
  };

  return (
    <aside className="hidden md:flex flex-col w-64 bg-black/40 border-r border-white/5 p-4 gap-6 sticky top-0 h-screen overflow-y-auto">
      <Link href="/" className="text-2xl font-black tracking-tight">
        SAMZ<span className="text-neon">.</span>
      </Link>

      <div>
        <p className="text-xs uppercase text-muted mb-2 px-3">Menu Utama</p>
        <div className="flex flex-col gap-1">
          {menu.map((m) => <Item key={m.href} href={m.href} label={m.label} Icon={m.icon} />)}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase text-muted mb-2 px-3">Koleksi</p>
        <div className="flex flex-col gap-1">
          {collection.map((m) => <Item key={m.label} href={m.href} label={m.label} Icon={m.icon} />)}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase text-muted mb-2 px-3">Akun</p>
        <div className="flex flex-col gap-1">
          {account.map((m) => <Item key={m.label} href={m.href} label={m.label} Icon={m.icon} />)}
        </div>
      </div>
    </aside>
  );
}