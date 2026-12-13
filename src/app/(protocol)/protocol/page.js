import ProtocolFoundation from "@/app/components/protocol/ProtocolFoundation";

/**
 * /protocol — parallel M1 foundation surface.
 * Existing `/` homepage remains the production entry.
 */
export default function ProtocolPage() {
  return (
    <main className="relative min-h-screen">
      <ProtocolFoundation />
    </main>
  );
}
