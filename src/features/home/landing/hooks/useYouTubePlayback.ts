"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** `idle`: sin disco puesto · `ended`: la canción terminó (el brazo se levanta). */
export type PlaybackStatus = "idle" | "playing" | "paused" | "ended";

export const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";

/** Estados del reproductor de YouTube que nos interesan (3 = cargando). */
const STATUS_BY_STATE: Record<number, PlaybackStatus> = { 0: "ended", 1: "playing", 2: "paused", 3: "playing" };

interface PlayerInfo {
  playerState?: number;
  currentTime?: number;
  duration?: number;
}

/**
 * Escucha y controla un video de YouTube embebido, por mensajes entre ventanas
 * (sin cargar la librería de YouTube). `onProgress` recibe el avance de 0 a 1.
 * Si YouTube no responde, el estado se queda en el último que se pidió.
 */
export function useYouTubePlayback(onProgress: (progress: number) => void) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const hello = useRef<ReturnType<typeof setInterval>>(undefined);
  const duration = useRef(0);
  const [status, setStatus] = useState<PlaybackStatus>("idle");

  const send = useCallback((message: object) => {
    frameRef.current?.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE_ORIGIN);
  }, []);

  const command = useCallback(
    (func: string, args: unknown[] = []) => send({ event: "command", func, args, id: "disco", channel: "widget" }),
    [send],
  );

  /** Al cargar el iframe, saluda al reproductor hasta que conteste. */
  const onFrameLoad = useCallback(() => {
    let tries = 0;
    clearInterval(hello.current);
    hello.current = setInterval(() => {
      tries += 1;
      if (tries > 20) clearInterval(hello.current);
      send({ event: "listening", id: "disco", channel: "widget" });
      command("addEventListener", ["onStateChange"]);
    }, 250);
  }, [send, command]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_ORIGIN || event.source !== frameRef.current?.contentWindow) return;
      if (typeof event.data !== "string") return;
      let data: { event?: string; info?: PlayerInfo | number | null };
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      clearInterval(hello.current);

      const info: PlayerInfo =
        typeof data.info === "number"
          ? data.event === "onStateChange"
            ? { playerState: data.info }
            : {}
          : (data.info ?? {});
      if (info.playerState !== undefined) {
        // -1 y 5: el navegador no dejó que arrancara solo; el disco espera quieto.
        setStatus(STATUS_BY_STATE[info.playerState] ?? "paused");
      }
      if (info.duration) duration.current = info.duration;
      if (info.currentTime !== undefined && duration.current > 0) {
        onProgress(Math.min(1, info.currentTime / duration.current));
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      clearInterval(hello.current);
    };
  }, [onProgress]);

  /** Prepara el cambio de canción: con `play`, la nueva arranca sola. */
  const load = useCallback(
    (play: boolean) => {
      clearInterval(hello.current);
      duration.current = 0;
      onProgress(0);
      setStatus(play ? "playing" : "idle");
    },
    [onProgress],
  );

  const toggle = useCallback(() => command(status === "playing" ? "pauseVideo" : "playVideo"), [command, status]);

  return { frameRef, status, load, toggle, onFrameLoad };
}
