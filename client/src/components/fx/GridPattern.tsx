import { cn } from "@/lib/utils";

/**
 * Fundo de grade sutil (linhas finas) com máscara radial,
 * padrão visual recorrente nas heros do 21st.dev.
 */
export default function GridPattern({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        "bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]",
        "bg-[size:64px_64px]",
        "[mask-image:radial-gradient(ellipse_75%_60%_at_50%_35%,black_25%,transparent_100%)]",
        className,
      )}
    />
  );
}
