import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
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
      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        {/* Navegação e cabeçalho */}
        <Link
          href={`/trilha/${trilha.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> {trilha.nome}
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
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
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" /> {modulo.duracaoMin} min
          </span>
          <span className="text-sm text-muted-foreground">
            Módulo {indice + 1} de {trilha.modulos.length}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{modulo.titulo}</h1>
        <p className="mt-2 text-muted-foreground">{modulo.descricao}</p>

        {/* Objetivos */}
        <Card className="mt-6 border-primary/20 bg-primary/5">
          <CardContent className="p-5">
            <h2 className="flex items-center gap-2 font-semibold">
              <Target className="h-4 w-4 text-primary" /> Objetivos de aprendizagem
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {modulo.objetivos.map(obj => (
                <li key={obj} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Lições */}
        <h2 className="mt-8 text-lg font-bold tracking-tight">Conteúdo do módulo</h2>
        <Accordion type="multiple" defaultValue={[modulo.licoes[0]?.titulo]} className="mt-3">
          {modulo.licoes.map((licao, i) => (
            <AccordionItem key={licao.titulo} value={licao.titulo}>
              <AccordionTrigger className="text-left font-medium hover:no-underline">
                <span>
                  <span className="mr-2 text-muted-foreground">{i + 1}.</span>
                  {licao.titulo}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pl-1">
                  {licao.conteudo.map(paragrafo => (
                    <li key={paragrafo} className="flex gap-2.5 text-sm leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{paragrafo}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Cenário de simulação para avatar */}
        <Card className="mt-8 overflow-hidden border-violet-200 dark:border-violet-900">
          <div className="bg-gradient-to-r from-indigo-700 to-violet-600 px-5 py-4 text-white">
            <h2 className="flex items-center gap-2 font-semibold">
              <Bot className="h-5 w-5" /> Cenário de simulação com avatar
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Pratique este módulo na área de avatares de treinamento TribeMD — exporte o
              cenário abaixo e plugue diretamente.
            </p>
          </div>
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{modulo.cenarioAvatar.titulo}</h3>
              <Badge variant="secondary">Nível: {ROTULO_NIVEL[modulo.cenarioAvatar.nivel]}</Badge>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <div className="font-medium text-muted-foreground">Persona do avatar</div>
                <p className="mt-1">{modulo.cenarioAvatar.persona}</p>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Contexto</div>
                <p className="mt-1">{modulo.cenarioAvatar.contexto}</p>
              </div>
            </div>

            <div className="text-sm">
              <div className="font-medium text-muted-foreground">Seu objetivo na simulação</div>
              <p className="mt-1">{modulo.cenarioAvatar.objetivo}</p>
            </div>

            <Separator />

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <div className="font-medium text-muted-foreground">
                  Desafios que o avatar apresentará
                </div>
                <ul className="mt-2 space-y-1.5">
                  {modulo.cenarioAvatar.desafios.map(d => (
                    <li key={d} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-medium text-muted-foreground">Critérios de avaliação</div>
                <ul className="mt-2 space-y-1.5">
                  {modulo.cenarioAvatar.criteriosAvaliacao.map(c => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button onClick={copiarCenario} variant="default" size="sm">
                <Copy className="mr-1.5 h-4 w-4" /> Copiar cenário (JSON)
              </Button>
              <Button onClick={baixarCenario} variant="outline" size="sm">
                <Download className="mr-1.5 h-4 w-4" /> Baixar .json
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Conclusão e navegação */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            onClick={() => alternarConclusao(trilha.id, modulo.id)}
            variant={feito ? "outline" : "default"}
            className="sm:w-auto">
            <CheckCircle2 className="mr-1.5 h-4 w-4" />
            {feito ? "Concluído ✓ (desmarcar)" : "Marcar módulo como concluído"}
          </Button>
          {proximo ? (
            <Link href={`/trilha/${trilha.id}/modulo/${proximo.id}`}>
              <Button variant="ghost" className="w-full sm:w-auto">
                Próximo: {proximo.titulo.length > 40 ? `${proximo.titulo.slice(0, 40)}…` : proximo.titulo}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Link href={`/trilha/${trilha.id}`}>
              <Button variant="ghost" className="w-full sm:w-auto">
                Você concluiu a trilha — voltar ao índice
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </PlatformLayout>
  );
}
