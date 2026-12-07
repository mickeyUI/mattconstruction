"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

export const JUMP_TO_SECTION_EVENT = "matt:jump-to-section";

/**
 * Dispatches an instant section-jump request to SmoothScrollProvider so Lenis
 * updates both its internal target and native scroll position immediately.
 */
export function jumpToSection(sectionId: string): void {
  window.dispatchEvent(
    new CustomEvent<{ sectionId: string }>(JUMP_TO_SECTION_EVENT, {
      detail: { sectionId },
    })
  );
}

/**
 * Resolves a section element by ID and jumps Lenis directly to it without
 * smooth scrolling or stale inertia.
 */
function scrollLenisToSection(lenis: Lenis | null, sectionId: string): void {
  if (sectionId === "__top__") {
    if (!lenis) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    lenis.reset();
    lenis.resize();
    lenis.scrollTo(0, { immediate: true, force: true });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  if (!lenis) {
    target.scrollIntoView({ behavior: "instant" });
    return;
  }

  lenis.reset();
  lenis.resize();
  lenis.scrollTo(target, { immediate: true, force: true });
}

/**
 * Initializes Lenis smooth scrolling with weighted inertia and handles both
 * instant section jumps and Next.js client-side route transitions.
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
     * Handles explicit navbar section-jump events even when the URL hash hasn't changed.
     */
    const handleJumpEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ sectionId?: string }>;
      const sectionId = customEvent.detail?.sectionId;
      if (!sectionId) return;
      scrollLenisToSection(lenis, sectionId);
    };

    /**
     * Syncs Lenis immediately after native browser hash changes so inertia never pulls back.
     */
    const handleHashChange = () => {
      const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (hashId) {
        scrollLenisToSection(lenis, hashId);
      } else {
        lenis.reset();
      }
    };

    /**
     * Advances Lenis interpolation on each animation frame.
     */
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    window.addEventListener(JUMP_TO_SECTION_EVENT, handleJumpEvent);
    window.addEventListener("hashchange", handleHashChange);
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.removeEventListener(JUMP_TO_SECTION_EVENT, handleJumpEvent);
      window.removeEventListener("hashchange", handleHashChange);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll position (or jump cleanly to hash target) and recompute page bounds on route change.
  useLayoutEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const lenis = lenisRef.current;
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));

    if (!hashId) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      lenis?.reset();
      lenis?.resize();
    }

    const rafId = window.requestAnimationFrame(() => {
      lenis?.resize();
      if (hashId) {
        scrollLenisToSection(lenis, hashId);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
