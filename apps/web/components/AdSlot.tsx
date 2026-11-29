// Empty "Advertisement" boxes read as a broken page. Slots render only once an ad network is wired
// up; at that point set NEXT_PUBLIC_ADS_ENABLED=true so the reserved space prevents layout shift.
const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

/** Fixed-size ad container; the reserved dimensions prevent layout shift when an ad loads. */
export function AdSlot({
  type = "banner",
  className = "",
}: {
  type?: "banner" | "sidebar" | "rectangle";
  className?: string;
}) {
  if (!ADS_ENABLED) return null;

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
