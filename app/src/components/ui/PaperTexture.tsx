export default function PaperTexture({ className = "" }: { className?: string }) {
  // “paper grain + folds” vibe, cheap but premium-looking
  return (
    <div
      className={[
        "pointer-events-none absolute inset-0 opacity-60",
        "bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.10),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.06),transparent_40%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_55%),linear-gradient(45deg,rgba(0,0,0,0.10),transparent_55%)]",
        className
      ].join(" ")}
    />
  );
}
