import { ProtocolProviders } from "@/app/components/protocol";

/**
 * Parallel Protocol layout (M1)
 * -----------------------------
 * Isolated from `(sub pages)` and the production homepage.
 * Applies theme-protocol + Lenis/GSAP providers only under /protocol.
 */
export const metadata = {
  title: "The Architect's Protocol",
  description:
    "MHP DOOMSDAY foundation — design tokens, typography, and animation architecture for Portfolio 2027.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProtocolLayout({ children }) {
  return (
    <div className="theme-protocol relative min-h-screen bg-protocol-obsidian font-body text-protocol-silver">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-protocol-haze"
        aria-hidden
      />
      <ProtocolProviders>{children}</ProtocolProviders>
    </div>
  );
}
