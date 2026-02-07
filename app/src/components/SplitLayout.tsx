export default function SplitLayout({
  left,
  right
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  // Mobile tetap 30/70, tidak stack vertikal
  return (
    <div className="h-dvh w-full overflow-hidden">
      <div className="grid h-full w-full grid-cols-[30%_70%] md:grid-cols-[38%_62%]">
        <aside className="h-full border-r border-white/10 bg-neutral-950">
          {left}
        </aside>
        <section className="h-full bg-neutral-950">
          {right}
        </section>
      </div>
    </div>
  );
}
