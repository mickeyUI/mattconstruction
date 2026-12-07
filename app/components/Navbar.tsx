"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { jumpToSection } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { number: "01", label: "Projects", href: "/#projects" },
  { number: "02", label: "Why MATT", href: "/#why-matt" },
  { number: "03", label: "Preconstruction", href: "/#preconstruction" },
  { number: "04", label: "VDC", href: "/#vdc" },
  { number: "05", label: "Mission", href: "/#mission" },
];

/**
 * Renders the fixed architectural navigation bar with the MATT logo, transparent-to-frosted
 * scroll transition, section jump links, and a full-screen mobile menu overlay.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle frosted dark header styling once the user scrolls past the top threshold.
  useEffect(() => {
    /**
     * Updates scrolled state based on vertical window scroll offset.
     */
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scrolling while the mobile menu overlay is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /**
   * Closes the mobile menu overlay when a navigation link is selected.
   */
  const closeMenu = () => setMenuOpen(false);

  /**
   * Jumps immediately to the target section when already on the homepage so re-clicking
   * the same hash link still scrolls reliably while clearing any active Lenis inertia.
   */
  const handleSectionLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    closeMenu();

    if (pathname !== "/" || !href.startsWith("/#")) {
      return;
    }

    event.preventDefault();
    const sectionId = href.slice(2);
    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, "", href);
    }
    jumpToSection(sectionId);
  };

  /**
   * Jumps back to the top of the homepage when clicking the MATT logo on /.
   */
  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();

    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    if (window.location.hash) {
      window.history.pushState(null, "", "/");
    }
    jumpToSection("__top__");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-neutral-950/80 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-neutral-950/65 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="MATT Construction Home"
            onClick={handleLogoClick}
            className="relative z-50 inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200"
          >
            <Image
              src="/matt-logo.svg"
              alt="MATT Construction"
              width={40}
              height={60}
              priority
              className="h-11 w-auto sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => handleSectionLinkClick(event, link.href)}
                className="font-mono text-xs tracking-[0.16em] text-stone-300 uppercase transition-colors hover:text-red-400"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={(event) => handleSectionLinkClick(event, "/#contact")}
              className="border border-red-500/40 px-4 py-2 font-mono text-xs tracking-[0.16em] text-stone-100 uppercase transition-colors duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 cursor-pointer border border-white/20 bg-neutral-950/60 px-3.5 py-2 font-mono text-[11px] tracking-[0.18em] text-stone-100 uppercase backdrop-blur-sm transition-colors hover:border-white/40 md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </motion.header>

      {/* Full-screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-neutral-950/98 px-6 pt-28 pb-10 backdrop-blur-lg md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-white/10 border-y border-white/10"
            >
              {[
                ...NAV_LINKS,
                { number: "06", label: "Contact", href: "/#contact" },
              ].map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={(event) =>
                      handleSectionLinkClick(event, link.href)
                    }
                    className="flex items-baseline justify-between py-5 text-stone-100 transition-colors hover:text-white"
                  >
                    <span className="font-display text-3xl font-semibold tracking-[-0.02em]">
                      {link.label}
                    </span>
                    <span className="font-mono text-xs tracking-[0.16em] text-stone-500">
                      {link.number}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <p className="font-mono text-[11px] tracking-[0.16em] text-stone-500 uppercase">
              MATT Construction Corporation
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
