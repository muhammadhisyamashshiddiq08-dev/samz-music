"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Hubungkan dengan Supabase Auth — lihat README.");
  };

  return (
    <div className="pt-20 max-w-md mx-auto">
      <h1 className="text-3xl font-black mb-1">Masuk</h1>
      <p className="text-muted mb-8 text-sm">Selamat datang kembali di SAMZ MUSIC</p>

      <form onSubmit={submit} className="space-y-4">
        <input
          type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-neon/50"
        />
        <input
          type="password" placeholder="Password" value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-neon/50"
        />
        <button className="w-full bg-neon text-black font-bold py-3 rounded-lg hover:bg-neonDark transition-colors">
          Masuk
        </button>
      </form>

      <p className="text-center text-sm text-muted mt-6">
        Belum punya akun? <Link href="/login" className="text-neon">Daftar</Link>
      </p>
    </div>
  );
}