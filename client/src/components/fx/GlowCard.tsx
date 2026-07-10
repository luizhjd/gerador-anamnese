import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card de vidro com spotlight que segue o mouse e borda que acende no hover —
 * o efeito clássico dos cards do 21st.dev.
 */
export default function GlowCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={cn(
        "group/glow relative overflow-hidden rounded-2xl",
        "border border-white/10 bg-white/[0.03] backdrop-blur-sm",
        "transition-colors duration-300 hover:border-violet-400/40",
        className,
      )}>
      {/* spotlight que segue o cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
        style={{
          background:
            "radial-gradient(480px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139, 92, 246, 0.14), transparent 65%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
