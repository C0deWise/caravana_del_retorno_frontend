"use client";

import React, { useRef, useState, useEffect } from "react";

interface MarqueeTextProps {
  /** El texto que se va a mostrar y animar */
  readonly text: string;
  /** Clases base para el texto (ej: "text-sm font-medium text-gray-800") */
  readonly className?: string;
  /** Velocidad de la animación. Mayor = más rápido. Por defecto 20. */
  readonly speed?: number;
  /** Duración mínima de la animación en segundos. Por defecto 3. */
  readonly minDuration?: number;
}

export function MarqueeText({
  text,
  className = "",
  speed = 20,
  minDuration = 3,
}: MarqueeTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const [isOverflowing, setIsOverflowing] = useState(false);
  const [marqueeStyle, setMarqueeStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const checkOverflow = () => {
      if (containerRef.current && textRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const textWidth = textRef.current.scrollWidth;

        if (textWidth > containerWidth) {
          setIsOverflowing(true);
          const gap = 40;
          const dist = textWidth + gap;
          const duration = Math.max(minDuration, dist / speed) + 1;

          setMarqueeStyle({
            "--marquee-dist": `-${dist}px`,
            "--marquee-duration": `${duration}s`,
          } as React.CSSProperties);
        } else {
          setIsOverflowing(false);
          setMarqueeStyle({});
        }
      }
    };

    const timeoutId = setTimeout(checkOverflow, 100);
    window.addEventListener("resize", checkOverflow);

    const observer = new ResizeObserver(checkOverflow);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkOverflow);
      observer.disconnect();
    };
  }, [text, speed, minDuration]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden relative">
      <div
        style={isOverflowing ? marqueeStyle : undefined}
        className={`${className} ${
          isOverflowing ? "animate-marquee gap-10" : "whitespace-nowrap inline-block"
        }`}
      >
        <span ref={textRef} className="inline-block shrink-0">
          {text}
        </span>
        {isOverflowing && (
          <span aria-hidden="true" className="inline-block shrink-0">
            {text}
          </span>
        )}
      </div>
    </div>
  );
}
