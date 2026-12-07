"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState, type FormEvent } from "react";

interface OfficeLocation {
  number: string;
  id: string;
  name: string;
  badge: string;
  addressLines: string[];
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  mapImage: string;
  coordinates: string;
}

const OFFICES: OfficeLocation[] = [
  {
    number: "01",
    id: "santa-fe-springs",
    name: "Santa Fe Springs",
    badge: "Headquarters",
    addressLines: ["9814 Norwalk Boulevard, Suite 100", "Santa Fe Springs, CA"],
    phoneDisplay: "562.903.2277",
    phoneHref: "tel:+15629032277",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=9814+Norwalk+Boulevard+Suite+100+Santa+Fe+Springs+CA",
    mapImage: "/contact/santa-fe-springs-map.jpg",
    coordinates: "33.9472° N, 118.0853° W",
  },
  {
    number: "02",
    id: "westlake-village",
    name: "Westlake Village",
    badge: "Southern California",
    addressLines: ["3059 Townsgate Road, Suite 102", "Westlake Village, CA"],
    phoneDisplay: "805.497.7744",
    phoneHref: "tel:+18054977744",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=3059+Townsgate+Road+Suite+102+Westlake+Village+CA",
    mapImage: "/contact/westlake-village-map.jpg",
    coordinates: "34.1458° N, 118.8056° W",
  },
  {
    number: "03",
    id: "las-vegas",
    name: "Las Vegas",
    badge: "Nevada",
    addressLines: ["2319 Western Avenue", "Las Vegas, NV"],
    phoneDisplay: "702.782.5770",
    phoneHref: "tel:+17027825770",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=2319+Western+Avenue+Las+Vegas+NV",
    mapImage: "/contact/las-vegas-map.jpg",
    coordinates: "36.1436° N, 115.1642° W",
  },
];

/**
 * Renders the interactive Contact & Footer section with a 3-office architectural selector,
 * direct inquiry form, and smooth Back-to-Top footer bar.
 */
export default function ContactSection() {
  const [activeOfficeIdx, setActiveOfficeIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const activeOffice = OFFICES[activeOfficeIdx];

  /**
   * Handles the lightweight inquiry form submission with immediate confirmation feedback.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  /**
   * Smoothly scrolls the window back to the top of the homepage.
   */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 w-full border-t border-white/10 bg-neutral-950 px-4 pt-20 pb-12 sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        {/* Monumental Contact Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-stone-400 uppercase">
              Contact
            </span>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-4xl leading-[1.03] font-semibold tracking-[-0.03em] text-[#e11d38] sm:text-6xl lg:text-7xl"
            >
              Let&rsquo;s Build Something Meaningful.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone-400 sm:text-base">
            Three regional offices across California and Nevada—ready to partner
            from early preconstruction through final handover.
          </p>
        </motion.div>

        {/* Interactive Office Selector (Left) + Active Office Dossier & Inquiry Form (Right) */}
        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
          {/* Left: Selectable office list */}
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {OFFICES.map((office, idx) => {
              const isActive = idx === activeOfficeIdx;

              return (
                <button
                  key={office.id}
                  type="button"
                  onClick={() => setActiveOfficeIdx(idx)}
                  aria-pressed={isActive}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200 sm:py-8 ${
                    isActive
                      ? "text-red-500"
                      : "text-stone-500 hover:text-stone-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.16em] text-stone-500">
                        {office.number}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-stone-400 uppercase">
                        {office.badge}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                      {office.name}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`font-mono text-lg transition-transform duration-300 ${
                      isActive
                        ? "translate-x-0 text-red-500"
                        : "-translate-x-2 text-stone-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active office details + quick inquiry form */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:col-span-7 lg:gap-12">
            {/* Active Office Dossier with dark-mode map background & shadow backdrop */}
            <div className="relative flex flex-col justify-between overflow-hidden border border-white/10 bg-neutral-900/50 p-7 sm:p-9">
              {/* Crossfading dark-styled map background */}
              {OFFICES.map((office, idx) => {
                const isActive = idx === activeOfficeIdx;
                return (
                  <div
                    key={office.id}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={office.mapImage}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 35vw"
                      className="scale-105 object-cover invert-[0.92] hue-rotate-180 contrast-[1.08] brightness-[0.85] saturate-[0.75]"
                    />
                  </div>
                );
              })}

              {/* Shadow backdrop so all office details stay sharp and readable */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/75 to-neutral-950/92"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOffice.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-[0.18em] text-stone-300 uppercase">
                        {activeOffice.badge}
                      </span>
                      <span className="font-mono text-[11px] text-stone-400">
                        {activeOffice.coordinates}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50">
                      {activeOffice.name}
                    </h3>

                    <address className="mt-5 space-y-1 text-base leading-relaxed text-stone-200 not-italic">
                      {activeOffice.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </address>

                    <a
                      href={activeOffice.phoneHref}
                      className="mt-5 inline-block font-mono text-lg tracking-wide text-stone-50 transition-colors hover:text-white"
                    >
                      {activeOffice.phoneDisplay}
                    </a>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-6">
                    <a
                      href={activeOffice.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-stone-100 uppercase transition-colors hover:text-white"
                    >
                      <span>Get Directions</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        &#8599;
                      </span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick Inquiry Form */}
            <div className="border border-white/10 bg-neutral-900/30 p-7 sm:p-9">
              <span className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Start a Conversation
              </span>

              {submitted ? (
                <div className="mt-6 space-y-4">
                  <p className="font-display text-2xl font-medium text-stone-50">
                    Message received.
                  </p>
                  <p className="text-sm leading-relaxed text-stone-300">
                    Thank you for reaching out to our {activeOffice.name}{" "}
                    office. A team member will follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 cursor-pointer border border-white/20 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-stone-200 uppercase transition-colors hover:border-stone-100 hover:bg-stone-100 hover:text-neutral-950"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] tracking-[0.14em] text-stone-400 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="mt-1.5 w-full border border-white/15 bg-neutral-950/70 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:border-stone-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-[0.14em] text-stone-400 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="mt-1.5 w-full border border-white/15 bg-neutral-950/70 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:border-stone-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] tracking-[0.14em] text-stone-400 uppercase"
                    >
                      Project or Inquiry ({activeOffice.name})
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      placeholder="Tell us about your project scope or timeline..."
                      className="mt-1.5 w-full resize-none border border-white/15 bg-neutral-950/70 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-600 focus:border-stone-300 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer border border-white/20 bg-transparent px-6 py-3 font-mono text-xs tracking-[0.18em] text-stone-100 uppercase transition-colors duration-300 hover:border-stone-100 hover:bg-stone-100 hover:text-neutral-950"
                  >
                    Send Inquiry &rarr;
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>Copyright &copy; 2026 MATT Construction Corporation</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer font-mono tracking-[0.16em] text-stone-400 uppercase transition-colors hover:text-stone-100"
          >
            Back to Top &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}
