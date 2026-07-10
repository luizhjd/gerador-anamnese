import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, Braces, Clock, Gauge, Sparkles } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import GlowCard from "@/components/fx/GlowCard";
import GridPattern from "@/components/fx/GridPattern";
import Marquee from "@/components/fx/Marquee";
import NumberTicker from "@/components/fx/NumberTicker";
import Reveal from "@/components/fx/Reveal";
import { Progress } from "@/components/ui/progress";
import { TOTAL_MODULOS, TRILHAS } from "@/data/trilhas";
import { useProgresso } from "@/hooks/useProgresso";

const COMPETENCIAS_MARQUEE = [
  "Visita médica",
  "Selling skills",
  "Trade marketing",
  "CFT & padronização",
  "KOL engagement",
  "Licitações",
  "Farmacovigilância",
  "Negociação",
  "E-detailing",
  "Storytelling científico",
  "Compliance",
  "Advisory boards",
  "SPIN selling",
  "Key account management",
];

export default function Dashboard() {
  const { totalConcluidos, progressoTrilha } = useProgresso();
  const horasTotais = Math.round(
    TRILHAS.reduce((acc, t) => acc + t.modulos.reduce((a, m) => a + m.duracaoMin, 0), 0) / 60,
  );
  const progressoGeral = Math.round((totalConcluidos / TOTAL_MODULOS) * 100);

  return (
    <PlatformLayout>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <GridPattern />
        {/* glows de fundo animados */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 animate-glow-drift rounded-full bg-violet-600/25 blur-[140px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-40 h-72 w-72 rounded-full bg-indigo-500/20 blur-[120px]"
        />

        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex w-fit items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.25)]">
            <Sparkles className="h-3.5 w-3.5" />
            TribeMD Digimed · Plataforma de treinamento farma
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-7 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            O campo farmacêutico,{" "}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
              dominado por completo
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Hard skills e soft skills para cada função — visita médica, PDV, hospitalar, MSL e
            gerência médica — com cenários de simulação plugáveis nos avatares de treinamento
            TribeMD.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#trilhas"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.4)] transition-all hover:shadow-[0_0_48px_rgba(124,58,237,0.55)]">
              Explorar trilhas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/competencias"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-200 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/10">
              Matriz de competências
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { valor: TRILHAS.length, sufixo: "", rotulo: "Trilhas por função" },
              { valor: TOTAL_MODULOS, sufixo: "", rotulo: "Módulos completos" },
              { valor: TOTAL_MODULOS, sufixo: "", rotulo: "Cenários de avatar" },
              { valor: horasTotais, sufixo: "h", rotulo: "De conteúdo" },
            ].map(stat => (
              <div
                key={stat.rotulo}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-sm">
                <div className="font-display text-3xl font-bold text-white">
                  <NumberTicker value={stat.valor} />
                  {stat.sufixo}
                </div>
                <div className="mt-1 text-xs text-zinc-500">{stat.rotulo}</div>
              </div>
            ))}
          </motion.div>

          {totalConcluidos > 0 && (
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <Gauge className="h-4 w-4 text-violet-400" /> Seu progresso geral
                </span>
                <span className="font-semibold text-white">
                  {totalConcluidos}/{TOTAL_MODULOS} · {progressoGeral}%
                </span>
              </div>
              <Progress value={progressoGeral} className="h-1.5 bg-white/10" />
            </div>
          )}
        </div>

        {/* Marquee de competências */}
        <Marquee className="pb-10">
          {COMPETENCIAS_MARQUEE.map(c => (
            <span
              key={c}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-400">
              {c}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── Trilhas (bento) ──────────────────────────────────── */}
      <section id="trilhas" className="relative mx-auto max-w-5xl scroll-mt-24 px-4 pb-20">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Trilhas de formação
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-500">
              Escolha a trilha da sua função. Fundamentos, Selling Skills e Soft Skills são
              transversais a todas.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {TRILHAS.map((trilha, i) => {
            const pct = progressoTrilha(trilha.id, trilha.modulos.length);
            const duracao = trilha.modulos.reduce((acc, m) => acc + m.duracaoMin, 0);
            return (
              <Reveal key={trilha.id} delay={(i % 2) * 0.08}>
                <Link href={`/trilha/${trilha.id}`} className="block h-full">
                  <GlowCard className="h-full">
                    <div className="flex h-full flex-col gap-4 p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${trilha.gradiente} text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)]`}>
                          <TrilhaIcon nome={trilha.icone} className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                          {trilha.cargo}
                        </span>
                      </div>

                      <div className="flex-1">
                        <h3 className="font-display text-lg font-semibold leading-snug text-white">
                          {trilha.nome}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-500">
                          {trilha.descricao}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-zinc-500">
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {trilha.modulos.length} módulos · ~{Math.round(duracao / 60)}h
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Bot className="h-3.5 w-3.5 text-violet-400" />
                            {trilha.modulos.length} simulações
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Progress value={pct} className="h-1 flex-1 bg-white/10" />
                          <span className="text-xs font-semibold text-zinc-400">{pct}%</span>
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Integração com avatares ──────────────────────────── */}
      <section className="relative mx-auto max-w-5xl px-4 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/80 via-[#0b0b16] to-violet-950/60 p-8 sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-[100px]"
            />
            <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-[0_8px_24px_rgba(124,58,237,0.4)]">
                  <Bot className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                  Plugado nos avatares de treinamento TribeMD
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Cada módulo carrega um cenário de simulação estruturado — persona, contexto,
                  objetivo, desafios e critérios de avaliação. Exporte em JSON com um clique e
                  pratique a habilidade com o avatar antes de encontrar o cliente real.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-[11px] leading-relaxed text-zinc-500 shadow-inner">
                <div className="mb-3 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
                  <span className="ml-2 flex items-center gap-1 text-zinc-600">
                    <Braces className="h-3 w-3" /> cenario-avatar.json
                  </span>
                </div>
                <pre className="overflow-x-auto">
                  <code>{`{
  "origem": "tribemd-digimed-academy",
  "cenario": {
    "persona": "Médico cético, baseado
       em evidências...",
    "objetivo": "Obter compromisso de
       prescrição para o perfil X",
    "desafios": [...],
    "criteriosAvaliacao": [...],
    "nivel": "avancado"
  }
}`}</code>
                </pre>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PlatformLayout>
  );
}
