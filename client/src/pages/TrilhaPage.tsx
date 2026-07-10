import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Bot, Brain, CheckCircle2, Clock, Wrench } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import GlowCard from "@/components/fx/GlowCard";
import GridPattern from "@/components/fx/GridPattern";
import Reveal from "@/components/fx/Reveal";
import { Progress } from "@/components/ui/progress";
import { getTrilha } from "@/data/trilhas";
import { useProgresso } from "@/hooks/useProgresso";
import NotFound from "./NotFound";

function SkillBadge({ tipo }: { tipo: "hard" | "soft" }) {
  return tipo === "hard" ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
      <Wrench className="h-3 w-3" /> Hard skill
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fuchsia-300">
      <Brain className="h-3 w-3" /> Soft skill
    </span>
  );
}

export default function TrilhaPage() {
  const { trilhaId } = useParams<{ trilhaId: string }>();
  const trilha = getTrilha(trilhaId ?? "");
  const { estaConcluido, progressoTrilha } = useProgresso();

  if (!trilha) return <NotFound />;

  const pct = progressoTrilha(trilha.id, trilha.modulos.length);
  const duracao = trilha.modulos.reduce((acc, m) => acc + m.duracaoMin, 0);

  return (
    <PlatformLayout>
      {/* Cabeçalho */}
      <section className="relative overflow-hidden">
        <GridPattern />
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-32 left-1/3 h-80 w-[560px] rounded-full bg-gradient-to-r ${trilha.gradiente} opacity-25 blur-[130px]`}
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-10 sm:pt-14">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Todas as trilhas
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${trilha.gradiente} text-white shadow-[0_12px_40px_rgba(124,58,237,0.4)]`}>
              <TrilhaIcon nome={trilha.icone} className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                {trilha.cargo}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {trilha.nome}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {trilha.descricao}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {trilha.modulos.length} módulos · ~{Math.round(duracao / 60)}h
                </span>
                <span className="flex items-center gap-1.5">
                  <Bot className="h-4 w-4 text-violet-400" />
                  {trilha.modulos.length} cenários de simulação
                </span>
              </div>
              <div className="mt-5 flex max-w-md items-center gap-3">
                <Progress value={pct} className="h-1.5 flex-1 bg-white/10" />
                <span className="text-sm font-semibold text-white">{pct}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 pt-4">
        <div className="grid gap-10 lg:grid-cols-[1fr_290px]">
          {/* Módulos em timeline */}
          <div>
            <h2 className="mb-5 font-display text-lg font-bold text-white">Módulos da trilha</h2>
            <div className="relative space-y-3 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-violet-500/40 before:via-white/10 before:to-transparent">
              {trilha.modulos.map((modulo, i) => {
                const feito = estaConcluido(trilha.id, modulo.id);
                return (
                  <Reveal key={modulo.id} delay={i * 0.04}>
                    <Link
                      href={`/trilha/${trilha.id}/modulo/${modulo.id}`}
                      className="relative block pl-12">
                      {/* nó da timeline */}
                      <span
                        className={`absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold ${
                          feito
                            ? "border-violet-400/60 bg-violet-500 text-white shadow-[0_0_16px_rgba(139,92,246,0.6)]"
                            : "border-white/15 bg-[#0b0b16] text-zinc-500"
                        }`}>
                        {feito ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                      </span>

                      <GlowCard>
                        <div className="p-5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <SkillBadge tipo={modulo.tipo} />
                            <span className="flex items-center gap-1 text-xs text-zinc-500">
                              <Clock className="h-3 w-3" /> {modulo.duracaoMin} min
                            </span>
                          </div>
                          <div className="mt-2 flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display font-semibold leading-snug text-white">
                                {modulo.titulo}
                              </h3>
                              <p className="mt-1.5 line-clamp-2 text-sm text-zinc-500">
                                {modulo.descricao}
                              </p>
                            </div>
                            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-600" />
                          </div>
                        </div>
                      </GlowCard>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Competências */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <Wrench className="h-4 w-4 text-indigo-400" /> Hard skills
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
                  {trilha.competencias.hard.map(c => (
                    <li key={c} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <Brain className="h-4 w-4 text-fuchsia-400" /> Soft skills
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
                  {trilha.competencias.soft.map(c => (
                    <li key={c} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </PlatformLayout>
  );
}
