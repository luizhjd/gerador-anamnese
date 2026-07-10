import { Link } from "wouter";
import { ArrowRight, Bot, CheckCircle2, Clock, Sparkles } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TOTAL_MODULOS, TRILHAS } from "@/data/trilhas";
import { useProgresso } from "@/hooks/useProgresso";

export default function Dashboard() {
  const { totalConcluidos, progressoTrilha } = useProgresso();
  const totalCenarios = TRILHAS.reduce((acc, t) => acc + t.modulos.length, 0);
  const progressoGeral = Math.round((totalConcluidos / TOTAL_MODULOS) * 100);

  return (
    <PlatformLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <Badge className="mb-4 border-white/20 bg-white/10 text-white hover:bg-white/15">
            <Sparkles className="mr-1 h-3 w-3" />
            TribeMD Digimed
          </Badge>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Formação completa para o campo da indústria farmacêutica
          </h1>
          <p className="mt-4 max-w-2xl text-base text-indigo-100/90 sm:text-lg">
            Hard skills e soft skills por função — Representante de PDV, Hospitalar, MSL e
            Gerente Médico — com cenários de simulação prontos para praticar com os avatares
            de treinamento TribeMD.
          </p>

          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            {[
              { valor: TRILHAS.length, rotulo: "Trilhas por função" },
              { valor: TOTAL_MODULOS, rotulo: "Módulos de treinamento" },
              { valor: totalCenarios, rotulo: "Cenários para avatares" },
            ].map(stat => (
              <div
                key={stat.rotulo}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
                <div className="text-2xl font-bold sm:text-3xl">{stat.valor}</div>
                <div className="text-xs text-indigo-100/80 sm:text-sm">{stat.rotulo}</div>
              </div>
            ))}
          </div>

          {totalConcluidos > 0 && (
            <div className="mt-6 max-w-2xl">
              <div className="mb-1.5 flex items-center justify-between text-sm text-indigo-100">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Seu progresso geral
                </span>
                <span className="font-semibold">
                  {totalConcluidos}/{TOTAL_MODULOS} módulos ({progressoGeral}%)
                </span>
              </div>
              <Progress value={progressoGeral} className="h-2 bg-white/15" />
            </div>
          )}
        </div>
      </section>

      {/* Trilhas */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">Trilhas de formação</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Escolha a trilha da sua função — Fundamentos e Soft Skills valem para todas.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TRILHAS.map(trilha => {
            const pct = progressoTrilha(trilha.id, trilha.modulos.length);
            const duracao = trilha.modulos.reduce((acc, m) => acc + m.duracaoMin, 0);
            return (
              <Link key={trilha.id} href={`/trilha/${trilha.id}`}>
                <Card className="group h-full cursor-pointer border-border/70 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
                  <CardContent className="flex h-full flex-col gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${trilha.gradiente} text-white shadow-md`}>
                        <TrilhaIcon nome={trilha.icone} className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-[11px]">
                        {trilha.cargo}
                      </Badge>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold leading-snug group-hover:text-primary">
                        {trilha.nome}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">
                        {trilha.descricao}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {trilha.modulos.length} módulos · ~{Math.round(duracao / 60)}h
                        </span>
                        <span className="flex items-center gap-1">
                          <Bot className="h-3.5 w-3.5" />
                          {trilha.modulos.length} cenários de avatar
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={pct} className="h-1.5 flex-1" />
                        <span className="w-9 text-right text-xs font-medium text-muted-foreground">
                          {pct}%
                        </span>
                      </div>
                    </div>

                    <span className="flex items-center gap-1 text-sm font-medium text-primary">
                      Acessar trilha
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Integração com avatares */}
      <section className="border-t border-border/60 bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white shadow-md">
              <Bot className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold">Pronto para os avatares de treinamento TribeMD</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Cada módulo inclui um cenário de simulação estruturado — persona, contexto,
                objetivo, desafios e critérios de avaliação — exportável em JSON para ser
                plugado diretamente na sua área de avatares. Abra qualquer módulo e use o botão
                "Exportar cenário".
              </p>
            </div>
          </div>
        </div>
      </section>
    </PlatformLayout>
  );
}
