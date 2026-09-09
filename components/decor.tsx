/**
 * Taqdimot uslubidagi fon bezaklari:
 * neon glow dog'lar, perspektiv panjara, burchakli chiziqlar, nuqtali naqsh.
 */

/* Og'ir blur qatlamlari alohida kompozitor qatlamiga chiqariladi —
   aks holda scroll paytida butun sahifa qayta chiziladi (transform-gpu). */
export function GlowField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="transform-gpu absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet/25 blur-[130px]" />
      <div className="transform-gpu absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-neon/20 blur-[120px]" />
      <div className="transform-gpu absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-magenta/15 blur-[110px]" />
    </div>
  );
}

export function GridFloor() {
  return (
    <div
      aria-hidden
      className="grid-floor transform-gpu pointer-events-none absolute inset-x-0 bottom-0 h-[340px] opacity-60"
    />
  );
}

export function DotMesh({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`dot-mesh pointer-events-none absolute ${className}`} />;
}

/** Slaydlardagi burchakli "circuit" chiziqlar */
export function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 90"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M0 74h44l14-14h40l14-14h50" />
      <path d="M0 84h54l14-14h44l14-14h56" opacity="0.55" />
      <path d="M160 46h58" opacity="0.8" />
      <circle cx="214" cy="46" r="4" />
      <rect x="60" y="24" width="10" height="18" opacity="0.5" />
      <rect x="76" y="24" width="10" height="18" opacity="0.35" />
      <rect x="92" y="24" width="6" height="18" opacity="0.25" />
    </svg>
  );
}

/** Sahifa bo'limlari uchun kichik neon yorliq */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-neon-soft">
      <span className="neon-line inline-block h-px w-8 bg-neon" />
      {children}
    </p>
  );
}
