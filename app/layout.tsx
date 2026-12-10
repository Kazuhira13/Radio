import type { Metadata } from "next";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import Player from "@/components/Player";

export const metadata: Metadata = {
  title: "Radios de Jalapa",
  description: "Escucha las radios locales de Jalapa en vivo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50 pb-24 text-gray-900 antialiased">
        {/* Todo lo que está dentro del Provider comparte el mismo reproductor */}
        <PlayerProvider>
          {children}
          <Player />
        </PlayerProvider>
      </body>
    </html>
  );
}
