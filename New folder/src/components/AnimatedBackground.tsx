export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.12),transparent_55%)]" />
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-amber-400/20 blur-3xl animate-blob" />
      <div className="absolute -right-40 top-40 h-[560px] w-[560px] rounded-full bg-fuchsia-500/15 blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute left-1/3 -bottom-52 h-[640px] w-[640px] rounded-full bg-sky-400/10 blur-3xl animate-blob animation-delay-4000" />
      <div className="absolute inset-0 bg-grid-faint opacity-60" />
      <div className="absolute inset-0 bg-noise opacity-[0.06]" />
    </div>
  );
}
