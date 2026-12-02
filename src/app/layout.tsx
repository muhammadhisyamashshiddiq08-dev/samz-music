import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Player from "@/components/Player";
import TopBar from "@/components/TopBar";
import { PlayerProvider } from "@/context/PlayerContext";

export const metadata: Metadata = {
  title: "SAMZ MUSIC",
  description: "Music streaming platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-bg text-white">
        <PlayerProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <TopBar />
              <main className="flex-1 overflow-y-auto px-4 md:px-8 pb-32">
                {children}
              </main>
            </div>
          </div>
          <Player />
        </PlayerProvider>
      </body>
    </html>
  );
}