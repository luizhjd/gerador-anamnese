import { Link, useLocation } from "wouter";
import { GraduationCap, LayoutGrid, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", rotulo: "Trilhas", icone: LayoutGrid },
  { href: "/competencias", rotulo: "Matriz de Competências", icone: Network },
];

/**
 * Casca comum da plataforma: cabeçalho com a marca TribeMD Digimed,
 * navegação principal e rodapé institucional.
 */
export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/tribemd-logo.png"
              alt="TribeMD"
              className="h-9 w-auto rounded-md bg-white p-0.5"
            />
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-foreground">
                Digimed Academy
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Treinamento Farma · TribeMD
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-1">
            {NAV.map(item => {
              const ativo =
                item.href === "/" ? location === "/" : location.startsWith(item.href);
              const Icone = item.icone;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    ativo
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}>
                  <Icone className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.rotulo}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/60 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" />
            TribeMD Digimed Academy — plataforma de treinamento para a indústria farmacêutica
          </span>
          <span>Cenários prontos para integração com avatares de treinamento TribeMD</span>
        </div>
      </footer>
    </div>
  );
}
