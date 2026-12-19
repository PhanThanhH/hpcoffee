import { useEffect, useRef } from "react";

// Hạt cà phê rơi theo cuộn trang. Vị trí cố định (không random) để SSR khớp.
const BEANS = [
  { left: 8, top: 10, size: 22, speed: 0.9, rot: 25, spin: 0.25, op: 0.9 },
  { left: 22, top: 55, size: 14, speed: 1.3, rot: -40, spin: -0.35, op: 0.7 },
  { left: 38, top: 20, size: 18, speed: 0.7, rot: 60, spin: 0.2, op: 0.6 },
  { left: 55, top: 70, size: 26, speed: 1.1, rot: -15, spin: 0.3, op: 0.85 },
  { left: 68, top: 30, size: 16, speed: 1.5, rot: 80, spin: -0.4, op: 0.75 },
  { left: 82, top: 60, size: 20, speed: 0.85, rot: 10, spin: 0.28, op: 0.8 },
  { left: 92, top: 15, size: 13, speed: 1.25, rot: -70, spin: -0.3, op: 0.6 },
  { left: 47, top: 45, size: 12, speed: 1.6, rot: 35, spin: 0.45, op: 0.55 },
];

export function useHeroParallax() {
  const imgRef = useRef<HTMLImageElement>(null);
  const beansRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.5);
      if (imgRef.current) imgRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(1.08)`;
      const beans = beansRef.current?.children;
      if (beans) {
        for (let i = 0; i < beans.length; i++) {
          const b = BEANS[i];
          const el = beans[i] as HTMLElement | undefined;
          if (!b || !el) continue;
          el.style.transform = `translate3d(0, ${y * b.speed}px, 0) rotate(${b.rot + y * b.spin}deg)`;
        }
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);

  return { imgRef, beansRef };
}

export function FallingBeans({ innerRef }: { innerRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={innerRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-full motion-reduce:hidden">
      {BEANS.map((b, i) => (
        <span key={i} className="absolute block will-change-transform"
          style={{ left: `${b.left}%`, top: `${b.top}%`, width: b.size, height: b.size * 1.35, opacity: b.op, transform: `rotate(${b.rot}deg)` }}>
          <span className="block size-full rounded-[50%] bg-linear-to-br from-gold/90 via-primary to-espresso shadow-md" />
          <span className="absolute inset-y-[12%] left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-espresso/80" />
        </span>
      ))}
    </div>
  );
}
