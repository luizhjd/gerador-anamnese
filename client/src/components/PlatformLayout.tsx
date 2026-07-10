import { Link, useLocation } from "wouter";
import { LayoutGrid, Network, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", rotulo: "Trilhas", icone: LayoutGrid },
  { href: "/competencias", rotulo: "Competências", icone: Network },
];

/**
 * Casca da plataforma em dark mode dedicado (a rota /anamnese permanece clara):
 * header flutuante de vidro, fundo profundo azul-marinho e rodapé institucional.
 */
export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="dark flex min-h-screen flex-col bg-[#07070f] text-foreground antialiased selection:bg-violet-500/30">
      {/* Header flutuante */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b0b16]/70 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/tribemd-logo.png"
              alt="TribeMD"
              className="h-8 w-auto rounded-lg bg-white p-0.5"
            />
            <div className="leading-none">
              <span className="block font-display text-sm font-semibold tracking-tight text-white">
                Digimed Academy
              </span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-violet-300/70">
                TribeMD · Farma
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-1">
            {NAV.map(item => {
              const ativo =
                item.href === "/"
                  ? location === "/" || location.startsWith("/trilha")
                  : location.startsWith(item.href);
              const Icone = item.icone;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                    ativo
                      ? "bg-white/10 text-white shadow-inner"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white",
                  )}>
                  <Icone className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.rotulo}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 pt-[4.5rem]">{children}</main>

      <footer className="relative border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center text-xs text-zinc-500 sm:flex-row sm:justify-between sm:text-left">
          <span className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
              <Sparkles className="h-3 w-3" />
            </span>
            TribeMD Digimed Academy — formação de campo para a indústria farmacêutica
          </span>
          <span className="text-zinc-600">
            Cenários integráveis aos avatares de treinamento TribeMD
          </span>
        </div>
      </footer>
    </div>
  );
}
