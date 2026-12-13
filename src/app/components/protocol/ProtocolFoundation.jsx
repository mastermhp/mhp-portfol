"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const TOKENS = [
  { name: "Obsidian", hex: "#080B09", swatch: "bg-protocol-obsidian", border: true },
  { name: "Deep emerald", hex: "#183B2D", swatch: "bg-protocol-deep-emerald" },
  { name: "Emerald accent", hex: "#36A878", swatch: "bg-protocol-emerald" },
  { name: "Muted green", hex: "#A5B997", swatch: "bg-protocol-muted-green" },
  { name: "Silver", hex: "#B8B9B3", swatch: "bg-protocol-silver" },
  { name: "Dark red", hex: "#6F2525", swatch: "bg-protocol-dark-red" },
  { name: "Antique gold", hex: "#C6A76A", swatch: "bg-protocol-antique-gold" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

/**
 * Non-3D foundation preview for M1.
 * Demonstrates identity, tokens, and typography without touching the live home.
 */
export default function ProtocolFoundation() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-16 sm:px-10 lg:px-12">
      <header className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-protocol-emerald">
          MHP · Protocol foundation · M1
        </p>
        <motion.h1
          className="font-display text-5xl leading-none tracking-wide text-protocol-silver sm:text-7xl lg:text-8xl"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          THE ARCHITECT&apos;S PROTOCOL
        </motion.h1>
        <motion.p
          className="max-w-2xl font-body text-base leading-relaxed text-protocol-muted-green sm:text-lg"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Cinematic science-fiction identity layer for Portfolio 2027. Dark
          emerald, metallic silver, and controlled HUD restraint — prepared in
          parallel so production routes stay untouched until cutover.
        </motion.p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-widest text-protocol-silver underline-offset-4 hover:text-protocol-emerald hover:underline"
          >
            ← Live portfolio home
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-protocol-muted-green/70">
            No 3D hero · No scroll story yet
          </span>
        </div>
      </header>

      <section className="protocol-panel rounded-sm p-6 sm:p-8" aria-labelledby="tokens-heading">
        <h2
          id="tokens-heading"
          className="font-mono text-xs uppercase tracking-[0.24em] text-protocol-antique-gold"
        >
          Color tokens
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {TOKENS.map((token) => (
            <li key={token.hex} className="flex flex-col gap-2">
              <div
                className={`h-16 w-full rounded-sm ${token.swatch} ${
                  token.border ? "border border-protocol-silver/20" : ""
                }`}
                aria-hidden
              />
              <div className="font-body text-sm text-protocol-silver">{token.name}</div>
              <div className="font-mono text-[11px] text-protocol-muted-green">
                {token.hex}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6 md:grid-cols-3" aria-labelledby="type-heading">
        <h2 id="type-heading" className="sr-only">
          Typography system
        </h2>
        <article className="protocol-panel rounded-sm p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-protocol-emerald">
            Display · Bebas Neue
          </p>
          <p className="mt-4 font-display text-4xl tracking-wide text-protocol-silver">
            PROTOCOL
          </p>
        </article>
        <article className="protocol-panel rounded-sm p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-protocol-emerald">
            Body · Space Grotesk
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-protocol-muted-green">
            Atmospheric body copy for acts, dossiers, and portal captions.
          </p>
        </article>
        <article className="protocol-panel rounded-sm p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-protocol-emerald">
            Labels · IBM Plex Mono
          </p>
          <p className="mt-4 font-mono text-sm text-protocol-silver">
            SYS.STATUS // READY_FOR_M2
          </p>
        </article>
      </section>

      <section className="protocol-panel rounded-sm p-6 sm:p-8" aria-labelledby="anim-heading">
        <h2
          id="anim-heading"
          className="font-mono text-xs uppercase tracking-[0.24em] text-protocol-antique-gold"
        >
          Animation architecture
        </h2>
        <dl className="mt-6 grid gap-4 font-body text-sm text-protocol-muted-green sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-protocol-silver">
              Framer Motion
            </dt>
            <dd className="mt-2">UI entrances & interface motion (active here).</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-protocol-silver">
              GSAP + ScrollTrigger
            </dt>
            <dd className="mt-2">Registered for M2 camera / chapter beats.</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-protocol-silver">
              Lenis
            </dt>
            <dd className="mt-2">
              Smooth scroll scoped to this route; respects reduced motion.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
