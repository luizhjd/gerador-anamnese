import { Link } from "wouter";
import { ArrowRight, Brain, Wrench } from "lucide-react";
import PlatformLayout from "@/components/PlatformLayout";
import TrilhaIcon from "@/components/TrilhaIcon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TRILHAS } from "@/data/trilhas";

/**
 * Visão consolidada de todas as competências (hard e soft) por função,
 * para gestores de treinamento planejarem programas por cargo.
 */
export default function CompetenciasPage() {
  return (
    <PlatformLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Matriz de Competências</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Visão consolidada das hard skills e soft skills desenvolvidas em cada trilha — use
          como referência para montar planos de desenvolvimento individuais e programas de
          simulação com avatares por função.
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl border border-border/70">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="min-w-[220px]">Trilha / Função</TableHead>
                <TableHead className="min-w-[280px]">
                  <span className="flex items-center gap-1.5">
                    <Wrench className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /> Hard skills
                  </span>
                </TableHead>
                <TableHead className="min-w-[280px]">
                  <span className="flex items-center gap-1.5">
                    <Brain className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" /> Soft skills
                  </span>
                </TableHead>
                <TableHead className="text-center">Módulos</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TRILHAS.map(trilha => (
                <TableRow key={trilha.id} className="align-top">
                  <TableCell>
                    <Link
                      href={`/trilha/${trilha.id}`}
                      className="group flex items-start gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${trilha.gradiente} text-white`}>
                        <TrilhaIcon nome={trilha.icone} className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="font-medium leading-snug group-hover:text-primary">
                          {trilha.nome}
                        </div>
                        <Badge variant="secondary" className="mt-1 text-[10px]">
                          {trilha.cargo}
                        </Badge>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {trilha.competencias.hard.map(c => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {trilha.competencias.soft.map(c => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </TableCell>
                  <TableCell className="text-center">
                    <Link
                      href={`/trilha/${trilha.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                      {trilha.modulos.length}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Card className="mt-8 border-border/70 bg-muted/40">
          <CardContent className="p-5 text-sm text-muted-foreground">
            <strong className="text-foreground">Como usar com os avatares TribeMD:</strong>{" "}
            identifique as competências prioritárias do profissional, selecione os módulos
            correspondentes nas trilhas e exporte os cenários de simulação (JSON) de cada módulo
            para montar a régua de prática no ambiente de avatares.
          </CardContent>
        </Card>
      </div>
    </PlatformLayout>
  );
}
