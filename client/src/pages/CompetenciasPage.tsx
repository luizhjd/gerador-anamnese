import { Link } from "wouter";
import { ArrowRight, Bot, Brain, Wrench } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import GlowCard from "@/components/fx/GlowCard";
import GridPattern from "@/components/fx/GridPattern";
import Reveal from "@/components/fx/Reveal";
import { TRILHAS } from "@/data/trilhas";

/**
 * Visão consolidada de todas as competências (hard e soft) por função,
 * para gestores de treinamento planejarem programas por cargo.
 */
export default function CompetenciasPage() {
  return (
    <PlatformLayout>
      <section className="relative overflow-hidden">
        <GridPattern />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-12 text-center sm:pt-16">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Matriz de{" "}
            <span className="bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
              Competências
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Hard skills e soft skills desenvolvidas em cada trilha — a referência para montar
            planos de desenvolvimento individuais e programas de simulação com avatares por
            função.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 pt-2">
        <div className="space-y-4">
          {TRILHAS.map((trilha, i) => (
            <Reveal key={trilha.id} delay={i * 0.04}>
              <GlowCard>
                <div className="grid gap-6 p-6 lg:grid-cols-[260px_1fr_1fr]">
                  <Link href={`/trilha/${trilha.id}`} className="group flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${trilha.gradiente} text-white shadow-[0_8px_24px_rgba(124,58,237,0.3)]`}>
                      <TrilhaIcon nome={trilha.icone} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display font-semibold leading-snug text-white group-hover:text-violet-300">
                        {trilha.nome}
                      </div>
                      <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                        {trilha.cargo}
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-violet-400">
                        {trilha.modulos.length} módulos <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                      <Wrench className="h-3.5 w-3.5" /> Hard skills
                    </div>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-400">
                      {trilha.competencias.hard.map(c => (
                        <li key={c} className="flex gap-2.5">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-fuchsia-300">
                      <Brain className="h-3.5 w-3.5" /> Soft skills
                    </div>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-400">
                      {trilha.competencias.soft.map(c => (
                        <li key={c} className="flex gap-2.5">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-zinc-400">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 text-white">
              <Bot className="h-4.5 w-4.5" />
            </span>
            <p>
              <strong className="text-white">Como usar com os avatares TribeMD:</strong>{" "}
              identifique as competências prioritárias do profissional, selecione os módulos
              correspondentes nas trilhas e exporte os cenários de simulação (JSON) de cada
              módulo para montar a régua de prática no ambiente de avatares.
            </p>
          </div>
        </Reveal>
      </section>
    </PlatformLayout>
  );
}
