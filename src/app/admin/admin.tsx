export default function Admin() {
  const stats = [
    { label: "Total Lagu", value: 6 },
    { label: "Total Artis", value: 6 },
    { label: "Total Album", value: 6 },
    { label: "Total User", value: 0 },
  ];

  return (
    <div className="pt-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard Admin</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-xl p-4">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="text-3xl font-black text-neon">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl p-6">
        <p className="text-muted text-sm">
          Panel admin lengkap (CRUD lagu/album/artis, upload cover & audio ke Supabase Storage,
          manajemen user) akan dihubungkan ke Supabase. Lihat README untuk langkah lengkap.
        </p>
      </div>
    </div>
  );
}