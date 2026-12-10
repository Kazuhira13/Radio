"use client";

import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import type { Radio } from "@/data/radios";

type Estado = "detenido" | "cargando" | "sonando" | "error";

type PlayerValue = {
  radio: Radio | null;
  estado: Estado;
  volumen: number;
  reproducir: (radio: Radio) => void;
  alternar: () => void;
  cambiarVolumen: (v: number) => void;
};

const PlayerContext = createContext<PlayerValue | null>(null);

// Esperas entre reintentos si se cae la señal: 1 s, 2 s, 4 s y 8 s
const ESPERAS = [1000, 2000, 4000, 8000];

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const radioRef = useRef<Radio | null>(null);
  const intentos = useRef(0);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [radio, setRadio] = useState<Radio | null>(null);
  const [estado, setEstado] = useState<Estado>("detenido");
  const [volumen, setVolumen] = useState(0.8);

  function limpiarTemporizador() {
    if (temporizador.current) clearTimeout(temporizador.current);
    temporizador.current = null;
  }

  // Conecta el <audio> a la URL y empieza a sonar
  function cargar(url: string) {
    const audio = audioRef.current;
    if (!audio) return;
    setEstado("cargando");
    audio.src = url;
    audio.play().catch((e: DOMException) => {
      // El navegador bloqueó el audio (no hubo toque del usuario)
      if (e.name === "NotAllowedError") setEstado("detenido");
      // AbortError = se cambió de radio antes de cargar; se ignora
    });
  }

  function reproducir(nueva: Radio) {
    limpiarTemporizador();
    intentos.current = 0;
    radioRef.current = nueva;
    setRadio(nueva);
    cargar(nueva.stream);
  }

  // Se llama cuando el stream falla o se corta
  function falla() {
    const audio = audioRef.current;
    const actual = radioRef.current;
    if (!audio || !actual || !audio.getAttribute("src")) return; // estaba pausado a propósito
    if (intentos.current >= ESPERAS.length) {
      setEstado("error");
      return;
    }
    setEstado("cargando");
    const espera = ESPERAS[intentos.current];
    intentos.current += 1;
    limpiarTemporizador();
    temporizador.current = setTimeout(() => cargar(actual.stream), espera);
  }

  function alternar() {
    const audio = audioRef.current;
    const actual = radioRef.current;
    if (!audio || !actual) return;

    if (estado === "sonando" || estado === "cargando") {
      // Pausar: se corta la descarga para no gastar datos
      limpiarTemporizador();
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setEstado("detenido");
    } else {
      // Reanudar o reintentar: se vuelve a conectar al vivo
      intentos.current = 0;
      cargar(actual.stream);
    }
  }

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volumen;
  }, [volumen]);

  useEffect(() => limpiarTemporizador, []);

  return (
    <PlayerContext.Provider
      value={{ radio, estado, volumen, reproducir, alternar, cambiarVolumen: setVolumen }}
    >
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          intentos.current = 0;
          setEstado("sonando");
        }}
        onWaiting={() => setEstado("cargando")}
        onError={falla}
        onEnded={falla}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer debe usarse dentro de PlayerProvider");
  return ctx;
}
