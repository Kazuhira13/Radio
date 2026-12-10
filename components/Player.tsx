"use client";

import { usePlayer } from "@/context/PlayerContext";

const TEXTOS = {
  detenido: "En pausa",
  cargando: "Conectando…",
  sonando: "En vivo",
  error: "No se pudo conectar",
};

export default function Player() {
  const { radio, estado, volumen, alternar, cambiarVolumen } = usePlayer();

  // No se muestra hasta que el usuario elige una radio
  if (!radio) return null;

  const boton = estado === "error" ? "Reintentar" : estado === "detenido" ? "Escuchar" : "Pausar";

  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white text-gray-900 shadow-lg">
      <div className="mx-auto flex max-w-3xl items-center gap-4 p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
          {radio.nombre.charAt(0)}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{radio.nombre}</p>
          <p className={`text-sm ${estado === "sonando" ? "font-semibold text-red-600" : "text-gray-500"}`}>
            {TEXTOS[estado]}
          </p>
        </div>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volumen}
          onChange={(e) => cambiarVolumen(Number(e.target.value))}
          aria-label="Volumen"
          className="hidden w-24 sm:block"
        />

        <button
          onClick={alternar}
          className="rounded-full bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800"
        >
          {boton}
        </button>
      </div>
    </div>
  );
}
