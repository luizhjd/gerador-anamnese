import { cn } from "@/lib/utils";

/** Faixa deslizante infinita com fade nas bordas. */
export default function Marquee({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}>
      <div className="flex w-max animate-marquee gap-4 pr-4">
        {children}
        {children}
      </div>
    </div>
  );
}
