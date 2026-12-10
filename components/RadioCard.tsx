"use client";

import Link from "next/link";
import { usePlayer } from "@/context/PlayerContext";
import type { Radio } from "@/data/radios";

export default function RadioCard({ radio }: { radio: Radio }) {
  const { radio: actual, estado, reproducir, alternar } = usePlayer();
  const esEsta = actual?.slug === radio.slug;
  const activa = esEsta && (estado === "sonando" || estado === "cargando");

  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 text-gray-900">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white">
        {radio.nombre.charAt(0)}
      </div>

      <div className="min-w-0 flex-1">
        <Link href={`/radio/${radio.slug}`} className="font-semibold hover:underline">
          {radio.nombre}
        </Link>
        <p className="text-sm text-gray-500">{radio.frecuencia}</p>
      </div>

      <button
        onClick={() => (esEsta ? alternar() : reproducir(radio))}
        className="rounded-full bg-blue-700 px-5 py-2 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        {activa ? "Pausar" : "Escuchar"}
      </button>
    </div>
  );
}
