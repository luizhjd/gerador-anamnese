import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Bot, Brain, CheckCircle2, Circle, Clock, Wrench } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getTrilha } from "@/data/trilhas";
import { useProgresso } from "@/hooks/useProgresso";
import NotFound from "./NotFound";

export default function TrilhaPage() {
  const { trilhaId } = useParams<{ trilhaId: string }>();
  const trilha = getTrilha(trilhaId ?? "");
  const { estaConcluido, progressoTrilha } = useProgresso();

  if (!trilha) return <NotFound />;

  const pct = progressoTrilha(trilha.id, trilha.modulos.length);
  const duracao = trilha.modulos.reduce((acc, m) => acc + m.duracaoMin, 0);

  return (
    <PlatformLayout>
      {/* Cabeçalho da trilha */}
      <section className={`bg-gradient-to-br ${trilha.gradiente} text-white`}>
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Todas as trilhas
          </Link>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <TrilhaIcon nome={trilha.icone} className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <Badge className="mb-2 border-white/25 bg-white/10 text-white hover:bg-white/15">
                {trilha.cargo}
              </Badge>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{trilha.nome}</h1>
              <p className="mt-2 max-w-3xl text-sm text-white/85 sm:text-base">
                {trilha.descricao}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {trilha.modulos.length} módulos · ~{Math.round(duracao / 60)}h de conteúdo
                </span>
                <span className="flex items-center gap-1.5">
                  <Bot className="h-4 w-4" />
                  {trilha.modulos.length} cenários de simulação
                </span>
              </div>
              <div className="mt-4 flex max-w-md items-center gap-3">
                <Progress value={pct} className="h-2 flex-1 bg-white/20" />
                <span className="text-sm font-semibold">{pct}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Lista de módulos */}
          <div>
            <h2 className="mb-4 text-lg font-bold tracking-tight">Módulos da trilha</h2>
            <div className="space-y-3">
              {trilha.modulos.map((modulo, i) => {
                const feito = estaConcluido(trilha.id, modulo.id);
                return (
                  <Link key={modulo.id} href={`/trilha/${trilha.id}/modulo/${modulo.id}`}>
                    <Card className="group cursor-pointer border-border/70 transition-all hover:border-primary/40 hover:shadow-md">
                      <CardContent className="flex items-start gap-4 p-4 sm:p-5">
                        <div className="mt-0.5 shrink-0">
                          {feito ? (
                            <CheckCircle2 className="h-6 w-6 text-primary" />
                          ) : (
                            <Circle className="h-6 w-6 text-muted-foreground/40" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium text-muted-foreground">
                              Módulo {i + 1}
                            </span>
                            <Badge
                              variant="outline"
                              className={
                                modulo.tipo === "hard"
                                  ? "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                                  : "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-300"
                              }>
                              {modulo.tipo === "hard" ? (
                                <Wrench className="mr-1 h-3 w-3" />
                              ) : (
                                <Brain className="mr-1 h-3 w-3" />
                              )}
                              {modulo.tipo === "hard" ? "Hard skill" : "Soft skill"}
                            </Badge>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {modulo.duracaoMin} min
                            </span>
                          </div>
                          <h3 className="mt-1 font-semibold leading-snug group-hover:text-primary">
                            {modulo.titulo}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                            {modulo.descricao}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Competências da trilha */}
          <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
            <Card className="border-border/70">
              <CardContent className="p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Wrench className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  Hard skills desenvolvidas
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {trilha.competencias.hard.map(c => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      {c}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-border/70">
              <CardContent className="p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Brain className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
                  Soft skills desenvolvidas
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {trilha.competencias.soft.map(c => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-500" />
                      {c}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </PlatformLayout>
  );
}
