"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Initializes Lenis smooth scrolling with weighted inertia and resets/resizes
 * Lenis state across Next.js client-side route transitions.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      content: document.body,
      lerp: 0.045,
      smoothWheel: true,
      wheelMultiplier: 0.65,
      syncTouch: true,
      syncTouchLerp: 0.04,
      touchMultiplier: 0.7,
      touchInertiaExponent: 1.15,
      anchors: false,
      stopInertiaOnNavigate: true,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    /**
     * Syncs Lenis immediately after instant browser hash jumps so inertia never pulls back.
     */
    const handleHashChange = () => {
      lenis.reset();
    };

    /**
     * Advances Lenis interpolation on each animation frame.
     */
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    window.addEventListener("hashchange", handleHashChange);
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll position, clear stale Lenis target/velocity, and recompute page bounds on route change.
  useLayoutEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const lenis = lenisRef.current;
    if (!lenis) return;

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    lenis.reset();
    lenis.resize();

    const rafId = window.requestAnimationFrame(() => {
      lenis.resize();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
