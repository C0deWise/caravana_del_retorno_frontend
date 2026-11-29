"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Spinner from "@/components/feedback/Spinner";
import { useAuth } from "@/auth/context/AuthContext";

// Sin tiempo mínimo: la página aparece en cuanto está lista.
const MIN_LOAD_TIME = 0;
// La pantalla de carga solo aparece si la carga tarda más que esto.
const OVERLAY_DELAY = 400;

function waitForImage(img: HTMLImageElement): Promise<void> {
  return new Promise<void>((resolve) => {
    if (img.complete && img.naturalWidth > 0) {
      resolve();
      return;
    }

    let loaded = false;

    const cleanup = () => {
      loaded = true;
      img.removeEventListener("load", onComplete);
      img.removeEventListener("error", onComplete);
    };

    function onComplete() {
      if (!loaded) {
        cleanup();
        resolve();
      }
    }

    img.addEventListener("load", onComplete, { once: true });
    img.addEventListener("error", onComplete, { once: true });
  });
}

async function waitForFonts(): Promise<void> {
  try {
    if (document?.fonts) {
      await document.fonts.ready;
    }
  } catch (e) {
    console.error("Error waiting for fonts", e);
  }
}

function handleResourcesLoaded(
  abortSignal: AbortSignal,
  startTime: number,
  onComplete: () => void,
  timeoutRef: React.RefObject<ReturnType<typeof setTimeout> | null>,
) {
  if (abortSignal.aborted) return;

  const elapsedTime = Date.now() - startTime;
  const remainingTime = Math.max(0, MIN_LOAD_TIME - elapsedTime);

  if (timeoutRef.current) clearTimeout(timeoutRef.current);

  if (remainingTime > 0) {
    timeoutRef.current = setTimeout(onComplete, remainingTime);
  } else {
    onComplete();
  }
}

export default function Template({ children }: { readonly children: React.ReactNode }) {
  const { isHydrating } = useAuth();
  const [loading, setLoading] = useState(true);
  // true cuando la carga ya tardó más de OVERLAY_DELAY: recién ahí se muestra la pantalla de carga.
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), OVERLAY_DELAY);
    return () => clearTimeout(timer);
  }, []);
  const showOverlay = (loading || isHydrating) && slow;
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const startTimeRef = useRef<number>(0);

  const checkResourcesLoaded = useCallback(() => {
    if (!containerRef.current) return;

    // Solo las imágenes de carga inmediata: las "lazy" no cargan hasta hacer
    // scroll, y esperarlas hacía que siempre se agotara el tiempo máximo.
    const images = Array.from(containerRef.current.querySelectorAll("img")).filter(
      (img) => img.loading !== "lazy",
    );
    const imagePromise =
      images.length === 0
        ? Promise.resolve()
        : Promise.all(images.map(waitForImage));

    const fontPromise = waitForFonts();

    void Promise.all([imagePromise, fontPromise]).finally(() => {
      const signal = abortControllerRef.current?.signal;
      if (!signal) return;
      handleResourcesLoaded(
        signal,
        startTimeRef.current,
        () => setLoading(false),
        timeoutRef,
      );
    });

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (!abortControllerRef.current?.signal.aborted) {
        setLoading(false);
      }
    }, 3500);
  }, []);

  useEffect(() => {
    if (isHydrating) return; // Wait until session is loaded before checking resources

    abortControllerRef.current = new AbortController();
    startTimeRef.current = Date.now();

    const rIC = globalThis.requestIdleCallback || ((cb: () => void) => setTimeout(cb, 1));
    const cIC = globalThis.cancelIdleCallback || ((id: ReturnType<typeof setTimeout> | number) => clearTimeout(id as number));

    const requestIdleCallbackId = rIC(
      () => {
        checkResourcesLoaded();
      },
      { timeout: 100 },
    );

    return () => {
      abortControllerRef.current?.abort();
      cIC(requestIdleCallbackId);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [checkResourcesLoaded, isHydrating]);

  return (
    <>
      {/* Spinner + fondo con gradiente - se desvanecen suavemente */}
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 px-6"
        style={{
          background: "linear-gradient(135deg, #024059 0%, #013548 50%, #02314d 100%)",
          opacity: showOverlay ? 1 : 0,
          filter: showOverlay ? "blur(0px)" : "blur(8px)",
          transition: "opacity 0.8s ease-out, filter 0.8s ease-out",
          pointerEvents: showOverlay ? "auto" : "none",
        }}
      >
        <Spinner size="xl" />
        <p
          className="text-white text-base md:text-lg font-semibold tracking-wide text-center max-w-sm md:max-w-md animate-pulse"
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            opacity: showOverlay ? 1 : 0,
            transition: showOverlay ? "opacity 0.6s ease-out 0.3s" : "none",
          }}
        >
          Conectando con la Caravana del Retorno, Florencia, Cauca...
        </p>
      </div>

      {/* Contenido - aparece conforme el spinner desaparece */}
      <div
        ref={containerRef}
        style={{
          display: loading || isHydrating ? "none" : "block",
          opacity: loading || isHydrating ? 0 : 1,
          transition: loading || isHydrating ? "none" : "opacity 0.8s ease-out",
          pointerEvents: loading || isHydrating ? "none" : "auto",
        }}
      >
        {children}
      </div>
    </>
  );
}

