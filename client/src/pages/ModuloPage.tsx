import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Braces,
  Brain,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Target,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import PlatformLayout from "@/components/PlatformLayout";
import GlowCard from "@/components/fx/GlowCard";
import Reveal from "@/components/fx/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getModulo } from "@/data/trilhas";
import { useProgresso } from "@/hooks/useProgresso";
import NotFound from "./NotFound";

const ROTULO_NIVEL = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
} as const;

export default function ModuloPage() {
  const { trilhaId, moduloId } = useParams<{ trilhaId: string; moduloId: string }>();
  const resultado = getModulo(trilhaId ?? "", moduloId ?? "");
  const { estaConcluido, alternarConclusao } = useProgresso();

  if (!resultado) return <NotFound />;
  const { trilha, modulo } = resultado;

  const indice = trilha.modulos.findIndex(m => m.id === modulo.id);
  const proximo = trilha.modulos[indice + 1];
  const feito = estaConcluido(trilha.id, modulo.id);

  // Payload no formato consumido pela área de avatares de treinamento TribeMD
  const payloadAvatar = {
    origem: "tribemd-digimed-academy",
    trilha: { id: trilha.id, nome: trilha.nome, cargo: trilha.cargo },
    modulo: { id: modulo.id, titulo: modulo.titulo, tipo: modulo.tipo },
    cenario: modulo.cenarioAvatar,
  };
  const payloadJson = JSON.stringify(payloadAvatar, null, 2);

  const copiarCenario = async () => {
    try {
      await navigator.clipboard.writeText(payloadJson);
      toast.success("Cenário copiado! Cole na área de avatares de treinamento.");
    } catch {
      toast.error("Não foi possível copiar. Use o botão de download.");
    }
  };

  const baixarCenario = () => {
    const blob = new Blob([payloadJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cenario-avatar-${trilha.id}-${modulo.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Cenário exportado em JSON.");
  };

  return (
    <PlatformLayout>
      <div className="relative mx-auto max-w-3xl px-4 pb-20 pt-8 sm:pt-12">
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-24 left-1/2 h-56 w-[480px] -translate-x-1/2 rounded-full bg-gradient-to-r ${trilha.gradiente} opacity-15 blur-[120px]`}
        />

        <Link
          href={`/trilha/${trilha.id}`}
          className="relative inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" /> {trilha.nome}
        </Link>

        <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
          {modulo.tipo === "hard" ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
              <Wrench className="h-3 w-3" /> Hard skill
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fuchsia-300">
              <Brain className="h-3 w-3" /> Soft skill
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-zinc-500">
            <Clock className="h-3.5 w-3.5" /> {modulo.duracaoMin} min
          </span>
          <span className="text-xs text-zinc-600">
            Módulo {indice + 1} de {trilha.modulos.length}
          </span>
        </div>

        <h1 className="relative mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          {modulo.titulo}
        </h1>
        <p className="relative mt-3 leading-relaxed text-zinc-400">{modulo.descricao}</p>

        {/* Objetivos */}
        <Reveal className="relative mt-8">
          <div className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-5">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <Target className="h-4 w-4 text-violet-400" /> Objetivos de aprendizagem
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
              {modulo.objetivos.map(obj => (
                <li key={obj} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Lições */}
        <Reveal className="relative">
          <h2 className="mt-10 font-display text-lg font-bold text-white">Conteúdo do módulo</h2>
          <Accordion type="multiple" defaultValue={[modulo.licoes[0]?.titulo]} className="mt-2">
            {modulo.licoes.map((licao, i) => (
              <AccordionItem
                key={licao.titulo}
                value={licao.titulo}
                className="border-white/[0.08]">
                <AccordionTrigger className="text-left font-medium text-zinc-200 hover:text-white hover:no-underline">
                  <span>
                    <span className="mr-2.5 font-mono text-xs text-violet-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {licao.titulo}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pl-1">
                    {licao.conteudo.map(paragrafo => (
                      <li
                        key={paragrafo}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-violet-400/70" />
                        <span>{paragrafo}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        {/* Cenário de simulação */}
        <Reveal className="relative">
          <div className="mt-10 overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-b from-violet-950/40 to-transparent shadow-[0_0_60px_rgba(124,58,237,0.12)]">
            <div className="border-b border-white/[0.08] px-6 py-5">
              <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                  <Bot className="h-5 w-5" />
                </span>
                Simulação com avatar
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Pratique este módulo com os avatares de treinamento TribeMD — exporte o cenário e
                plugue diretamente.
              </p>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-white">{modulo.cenarioAvatar.titulo}</h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  {ROTULO_NIVEL[modulo.cenarioAvatar.nivel]}
                </span>
              </div>

              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-violet-300/80">
                    Persona do avatar
                  </div>
                  <p className="mt-1.5 text-zinc-300">{modulo.cenarioAvatar.persona}</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-violet-300/80">
                    Contexto
                  </div>
                  <p className="mt-1.5 text-zinc-300">{modulo.cenarioAvatar.contexto}</p>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-violet-300/80">
                  Seu objetivo na simulação
                </div>
                <p className="mt-1.5 text-zinc-300">{modulo.cenarioAvatar.objetivo}</p>
              </div>

              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300/80">
                    Desafios do avatar
                  </div>
                  <ul className="mt-2 space-y-2 text-zinc-400">
                    {modulo.cenarioAvatar.desafios.map(d => (
                      <li key={d} className="flex gap-2.5">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300/80">
                    Critérios de avaliação
                  </div>
                  <ul className="mt-2 space-y-2 text-zinc-400">
                    {modulo.cenarioAvatar.criteriosAvaliacao.map(c => (
                      <li key={c} className="flex gap-2.5">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* preview técnico do payload */}
              <div className="rounded-xl border border-white/[0.08] bg-black/60 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-600">
                    <Braces className="h-3.5 w-3.5" />
                    cenario-avatar-{trilha.id}-{modulo.id}.json
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={copiarCenario}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition-shadow hover:shadow-[0_0_32px_rgba(124,58,237,0.5)]">
                      <Copy className="h-3.5 w-3.5" /> Copiar
                    </button>
                    <button
                      onClick={baixarCenario}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10">
                      <Download className="h-3.5 w-3.5" /> Baixar
                    </button>
                  </div>
                </div>
                <pre className="max-h-44 overflow-auto font-mono text-[11px] leading-relaxed text-emerald-300/70">
                  <code>{payloadJson}</code>
                </pre>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Conclusão e navegação */}
        <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => alternarConclusao(trilha.id, modulo.id)}
            className={
              feito
                ? "inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/15"
                : "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)] transition-shadow hover:shadow-[0_0_40px_rgba(124,58,237,0.5)]"
            }>
            <CheckCircle2 className="h-4 w-4" />
            {feito ? "Módulo concluído" : "Marcar como concluído"}
          </button>
          {proximo ? (
            <Link
              href={`/trilha/${trilha.id}/modulo/${proximo.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white">
              Próximo módulo
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href={`/trilha/${trilha.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:text-white">
              Trilha concluída — voltar ao índice
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </PlatformLayout>
  );
}
