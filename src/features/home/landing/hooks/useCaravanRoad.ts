"use client";

import { useEffect, useRef, useState } from "react";

/** Trazado de la carretera, en píxeles de la escena. */
export interface RoadGeometry {
  d: string;
  width: number;
  height: number;
  /** Altura del tramo horizontal, si la primera fila va de lado; si no, 0. */
  rowY: number;
}

/** Punto muestreado de la carretera: distancia recorrida, posición y dirección. */
interface Sample {
  len: number;
  x: number;
  y: number;
  angle: number;
}

/** Ancho desde el que la carretera cruza de lado a lado (antes va a la izquierda). */
const WIDE = 1024;
/** Ancho máximo del contenido (max-w-6xl): la carretera se ubica dentro de él. */
const CONTENT = 1152;
/** Altura de la pantalla (0 a 1) a la que siempre va la chiva. */
const CHIVA_LINE = 0.58;
/** Curva con la que el tramo horizontal dobla hacia abajo. */
const CORNER = 100;
/** Muestras por tramo de curva. */
const STEPS = 28;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/**
 * Carretera de "Así es el Retorno": la traza entre las paradas y mueve la
 * chiva (y los carros que se le unen) según el scroll.
 *
 * Todo se busca dentro de la escena por atributos:
 *  - `data-road="0.8"`: parada; la carretera pasa a su lado en esa fracción del ancho.
 *  - `data-row`: franja por donde la carretera pasa de lado, bajo las dos primeras
 *    paradas (solo si se ve, o sea en pantallas anchas). Ahí la chiva va de lado:
 *    la escena lleva `data-side`, y `data-lit-row` ilumina ese tramo.
 *  - `data-joins`: parada en la que los demás vehículos se unen a la chiva.
 *  - `data-town="start|end"`: entrada y salida del pueblo (tapan la carretera).
 *  - `data-vehicle="0|1|2"`: vehículos, en orden de marcha.
 *  - `data-lit`: copia iluminada de la carretera (lo ya recorrido).
 *  - `data-arrival`: banda de la llegada; recibe `--fill` (0 a 1).
 *
 * Escribe directo en el DOM (sin re-render de React por cuadro) y solo corre
 * mientras la sección está cerca de la pantalla. Con movimiento reducido deja
 * la caravana quieta, llegando al pueblo.
 */
export function useCaravanRoad() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<RoadGeometry | null>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const scroller = scene.closest<HTMLElement>(".custom-scrollbar");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const all = (selector: string) => Array.from(scene.querySelectorAll<HTMLElement>(selector));
    const one = (selector: string) => scene.querySelector<HTMLElement>(selector);

    const stops = all("[data-road]");
    // En orden de marcha: en el HTML van al revés, para que la chiva quede encima.
    const vehicles = all("[data-vehicle]").sort((a, b) => Number(a.dataset.vehicle) - Number(b.dataset.vehicle));
    const joinStop = one("[data-joins]");
    const townStart = one('[data-town="start"]');
    const townEnd = one('[data-town="end"]');
    const arrival = one("[data-arrival]");
    const row = one("[data-row]");

    let samples: Sample[] = [];
    let stopTops: number[] = [];
    let joinY = 0;
    let townTop = 0;
    let townBottom = 0;
    let height = 0;
    let startY = 0;
    let rowY = 0;
    let rowEnd = 0;
    let width = 0;
    let gap = 120;
    let current = -1;
    let last = 0;
    let frame = 0;
    let near = false;

    /** Búsqueda binaria: los puntos van siempre en orden, por `len` y por `y`. */
    const at = (key: "len" | "y", value: number): Sample => {
      let lo = 0;
      let hi = samples.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (samples[mid][key] <= value) lo = mid;
        else hi = mid;
      }
      const a = samples[lo];
      const b = samples[hi];
      const t = clamp((value - a[key]) / (b[key] - a[key] || 1), 0, 1);
      const mix = (from: number, to: number) => from + (to - from) * t;
      return { len: mix(a.len, b.len), x: mix(a.x, b.x), y: mix(a.y, b.y), angle: mix(a.angle, b.angle) };
    };

    const measure = () => {
      const box = scene.getBoundingClientRect();
      if (!box.width || !townStart || !townEnd) return;
      const wide = box.width >= WIDE;
      const inner = Math.min(box.width, CONTENT);
      const left = (box.width - inner) / 2;
      const lane = box.width < 640 ? 40 : 64;
      const place = (fraction: number) => (wide ? left + inner * fraction : lane);
      const top = (el: HTMLElement) => el.getBoundingClientRect().top - box.top;

      height = box.height;
      width = box.width;
      rowY = row?.offsetHeight ? top(row) + row.offsetHeight * 0.66 : 0;
      gap = wide ? 104 : 74;
      startY = wide ? 150 : 110;
      townTop = top(townStart);
      townBottom = townEnd.getBoundingClientRect().bottom - box.top;
      stopTops = stops.map(top);
      joinY = joinStop ? top(joinStop) + joinStop.offsetHeight * 0.45 : 0;

      // Dos puntos por parada (para que la vía corra a su lado) y el paso por el pueblo.
      const sway = wide ? 22 : 8;
      const points: [number, number][] = [];
      const turnX = Math.min(box.width - 70, left + inner + 30);
      if (rowY) points.push([turnX, rowY + CORNER]);
      stops.forEach((stop, i) => {
        // Las paradas de la fila quedan sobre el tramo horizontal.
        if (rowY && i < 2) return;
        const x = place(Number(stop.dataset.road));
        const y = stopTops[i];
        if (i === 0) points.push([x - sway, 0]);
        if (stop === stops[stops.length - 1]) {
          points.push([place(0.5), townTop], [place(0.62), townBottom]);
        }
        // Antes del pueblo se suelta más arriba, para que la última curva sea amplia.
        const release = stop === joinStop ? 0.62 : 0.78;
        points.push([x + sway, y + stop.offsetHeight * 0.36], [x - sway, y + stop.offsetHeight * release]);
      });
      points.push([place(0.7), height]);

      // Curvas con salida y llegada verticales: la vía nunca se devuelve hacia arriba.
      const start: [number, number] = rowY ? [-90, rowY] : points[0];
      let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
      let len = 0;
      samples = [{ len: 0, x: start[0], y: start[1], angle: rowY ? Math.PI / 2 : 0 }];
      const curve = (ax: number, ay: number, bx: number, by: number, x1: number, y1: number) => {
        const { x: x0, y: y0 } = samples[samples.length - 1];
        d += `C${[ax, ay, bx, by, x1, y1].map((v) => v.toFixed(1)).join(" ")}`;
        for (let s = 1; s <= STEPS; s++) {
          const t = s / STEPS;
          const u = 1 - t;
          const mix = (p0: number, p1: number, p2: number, p3: number) =>
            p0 * u * u * u + 3 * p1 * u * u * t + 3 * p2 * u * t * t + p3 * t * t * t;
          const x = mix(x0, ax, bx, x1);
          const y = mix(y0, ay, by, y1);
          const prev = samples[samples.length - 1];
          len += Math.hypot(x - prev.x, y - prev.y);
          samples.push({ len, x, y, angle: Math.atan2(x - prev.x, y - prev.y) });
        }
      };
      rowEnd = 0;
      if (rowY) {
        const x = turnX - CORNER;
        d += `L${x.toFixed(1)} ${rowY.toFixed(1)}`;
        len = x - start[0];
        rowEnd = len;
        samples.push({ len, x, y: rowY, angle: Math.PI / 2 });
        curve(x + CORNER * 0.55, rowY, turnX, rowY + CORNER * 0.45, turnX, rowY + CORNER);
      }
      for (let i = 1; i < points.length; i++) {
        const [x0, y0] = points[i - 1];
        const [x1, y1] = points[i];
        const mid = (y0 + y1) / 2;
        curve(x0, mid, x1, mid, x1, y1);
      }
      setGeometry({ d, width: box.width, height, rowY });
    };

    /**
     * Deja a oscuras los últimos `rest` píxeles de la vía. La ventana sube y su
     * contenido baja lo mismo: recorta solo con `transform`, sin repintar el SVG.
     */
    const light = (rest: number) => {
      // Se consulta aquí porque React la crea después de la primera medición.
      const lit = one("[data-lit]");
      const inner = lit?.firstElementChild as HTMLElement | null | undefined;
      if (!lit || !inner) return;
      lit.style.transform = `translate3d(0, ${(-rest).toFixed(1)}px, 0)`;
      inner.style.transform = `translate3d(0, ${rest.toFixed(1)}px, 0)`;
    };

    /** Lo mismo para el tramo horizontal: lo recorrido queda a la izquierda. */
    const lightRow = (rest: number) => {
      const lit = one("[data-lit-row]");
      const inner = lit?.firstElementChild as HTMLElement | null | undefined;
      if (!lit || !inner) return;
      lit.style.transform = `translate3d(${(-rest).toFixed(1)}px, 0, 0)`;
      inner.style.transform = `translate3d(${rest.toFixed(1)}px, 0, 0)`;
    };

    /** Pone los vehículos y la luz de la carretera en la distancia `len`. */
    const drive = (len: number) => {
      const lead = at("len", len);
      const side = rowY > 0 && len < rowEnd + 34;
      scene.toggleAttribute("data-side", side);
      vehicles.forEach((vehicle, i) => {
        const p = at("len", Math.max(0, len - gap * i));
        const lean = side && i === 0 ? Math.sin(p.len * 0.05) * 0.7 : clamp((p.angle * -180) / Math.PI / 5, -13, 13);
        const bounce = Math.sin(p.len * 0.09 + i) * 1.6;
        vehicle.style.transform = `translate3d(${p.x.toFixed(1)}px, ${(p.y + bounce).toFixed(1)}px, 0) rotate(${lean.toFixed(1)}deg)`;
      });
      light(side ? height : height - lead.y);
      lightRow(side ? width - lead.x : 0);
      // Con la fila de lado, se unen cuando ya todos van de bajada.
      const joined = rowY ? len > rowEnd + CORNER + gap * (vehicles.length - 1) : lead.y > joinY;
      scene.toggleAttribute("data-joined", joined && lead.y < townBottom);
      scene.toggleAttribute("data-leaving", lead.y > (townTop + townBottom) / 2);
      stops.forEach((stop, i) =>
        stop.toggleAttribute("data-reached", rowY && i < 2 ? !side || lead.x > width * (i ? 0.56 : 0.16) : lead.y > stopTops[i] + 40),
      );
    };

    const tick = (now: number) => {
      frame = 0;
      if (!samples.length) return;
      const view = scroller?.clientHeight ?? window.innerHeight;
      const viewTop = scroller?.getBoundingClientRect().top ?? 0;
      const sceneTop = scene.getBoundingClientRect().top;
      const arrivalTop = arrival?.getBoundingClientRect().top ?? 0;

      const line = viewTop + view * CHIVA_LINE - sceneTop;
      // En la fila avanza de lado mientras la vía sube desde el borde de la pantalla.
      const target =
        rowY && line < rowY
          ? rowEnd * clamp(1 - (rowY - line) / (view * (1 - CHIVA_LINE)), 0, 1)
          : at("y", clamp(line, rowY || startY, height)).len;
      const dt = Math.min(64, now - last);
      last = now;
      // La chiva alcanza al scroll con suavidad; la primera vez aparece ya en su sitio.
      current = current < 0 ? target : current + (target - current) * (1 - Math.exp(-dt / 130));
      drive(current);

      if (arrival) {
        // De cuando la banda asoma (70 % de la pantalla) a cuando ya está arriba (25 %).
        const p = clamp((viewTop + view * 0.7 - arrivalTop) / (view * 0.45), 0, 1);
        arrival.style.setProperty("--fill", p.toFixed(3));
      }
      if (Math.abs(target - current) > 0.4) request();
    };

    const request = () => {
      if (!frame && near && !motionQuery.matches) frame = requestAnimationFrame(tick);
    };

    /** Estado quieto: la caravana completa llegando al pueblo y todo visible. */
    const park = () => {
      if (!samples.length) return;
      drive(at("y", townTop - 190).len);
      light(0);
      lightRow(0);
      stops.forEach((stop) => stop.setAttribute("data-reached", ""));
      arrival?.style.setProperty("--fill", "1");
    };

    const refresh = () => {
      measure();
      current = -1;
      if (motionQuery.matches) park();
      else request();
    };

    const sizes = new ResizeObserver(refresh);
    sizes.observe(scene);
    const visibility = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        request();
      },
      { root: scroller, rootMargin: "20% 0px" },
    );
    visibility.observe(scene);
    const source: HTMLElement | Window = scroller ?? window;
    source.addEventListener("scroll", request, { passive: true });
    motionQuery.addEventListener("change", refresh);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      source.removeEventListener("scroll", request);
      motionQuery.removeEventListener("change", refresh);
    };
  }, []);

  return { sceneRef, geometry };
}
