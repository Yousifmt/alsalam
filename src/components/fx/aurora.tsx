import { cn } from "@/lib/utils";

/** Slowly drifting colour glows (brand indigo + orange) used behind heroes. */
export function Aurora({ className, soft = false }: { className?: string; soft?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute -top-[25%] start-[-15%] h-[70vmax] w-[70vmax] rounded-full animate-aurora-1",
          "bg-[radial-gradient(closest-side,rgba(99,102,241,0.30),transparent)]",
          soft && "opacity-70"
        )}
      />
      <div
        className={cn(
          "absolute -top-[35%] end-[-20%] h-[65vmax] w-[65vmax] rounded-full animate-aurora-2",
          "bg-[radial-gradient(closest-side,rgba(245,130,31,0.26),transparent)]",
          soft && "opacity-60"
        )}
      />
      <div
        className={cn(
          "absolute bottom-[-40%] start-[15%] h-[60vmax] w-[60vmax] rounded-full animate-aurora-3",
          "bg-[radial-gradient(closest-side,rgba(20,21,82,0.95),transparent)]"
        )}
      />
    </div>
  );
}
