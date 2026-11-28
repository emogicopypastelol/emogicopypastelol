/** Fixed-size placeholder; the reserved dimensions prevent layout shift when an ad loads. */
export function AdSlot({
  type = "banner",
  className = "",
}: {
  type?: "banner" | "sidebar" | "rectangle";
  className?: string;
}) {
  return (
    <div
      className={`ad-slot ad-slot-${type} ${className}`}
      role="complementary"
      aria-label="Advertisement Space"
    >
      <div className="flex flex-col items-center justify-center gap-1 opacity-30 select-none pointer-events-none p-3 text-center">
        <span className="text-[10px] uppercase font-medium tracking-widest text-muted-foreground">Advertisement</span>
      </div>
    </div>
  );
}
