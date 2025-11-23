import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { APP_LOGO, APP_TITLE } from "@/const";
import { especialidades } from "@/data/especialidades";
import { FileText, Loader2, Copy, Download, Settings } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PROMPT_PADRAO = `Você é um assistente médico especializado em criar anamneses detalhadas. Sua tarefa é gerar uma {especialidade} completa e bem estruturada a partir da transcrição de uma consulta médica. 

Estruture a anamnese seguindo o padrão profissional da especialidade escolhida, incluindo:
- Queixa Principal
- Histórico Médico
- Exame Físico
- Testes Diagnósticos (quando aplicável)
- Impressão Clínica
- Conduta

Seja detalhado, objetivo e use terminologia médica apropriada. Organize as informações de forma clara e profissional.`;

export default function Home() {
  const [especialidade, setEspecialidade] = useState<string>("");
  const [transcricao, setTranscricao] = useState<string>("");
  const [anamnese, setAnamnese] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [usarPromptPersonalizado, setUsarPromptPersonalizado] = useState(false);
  const [promptPersonalizado, setPromptPersonalizado] = useState("");

  const handleGerarAnamnese = async () => {
    if (!especialidade) {
      toast.error("Por favor, selecione uma especialidade");
      return;
    }
    if (!transcricao.trim()) {
      toast.error("Por favor, insira a transcrição da consulta");
      return;
    }
    if (usarPromptPersonalizado && !promptPersonalizado.trim()) {
      toast.error("Por favor, insira um prompt personalizado ou desative a opção");
      return;
    }

    setIsLoading(true);
    try {
      const promptSistema = usarPromptPersonalizado 
        ? promptPersonalizado 
        : PROMPT_PADRAO.replace("{especialidade}", especialidade);

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: promptSistema
            },
            {
              role: "user",
              content: `Transcrição da consulta:\n\n${transcricao}`
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        throw new Error("Erro ao gerar anamnese");
      }

      const data = await response.json();
      const anamneseGerada = data.choices[0].message.content;
      setAnamnese(anamneseGerada);
      toast.success("Anamnese gerada com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar anamnese. Verifique sua conexão e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopiar = () => {
    navigator.clipboard.writeText(anamnese);
    toast.success("Anamnese copiada para a área de transferência!");
  };

  const handleBaixar = () => {
    const blob = new Blob([anamnese], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anamnese-${especialidade.toLowerCase().replace(/\s+/g, "-")}-${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Anamnese baixada com sucesso!");
  };



  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt="TribeMD Assist" className="h-10" />}
            <div>
              <h1 className="text-xl font-semibold text-foreground">{APP_TITLE}</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Dados da Consulta
                </CardTitle>
                <CardDescription>
                  Selecione a especialidade e insira a transcrição da consulta
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="especialidade">Especialidade</Label>
                  <Select value={especialidade} onValueChange={setEspecialidade}>
                    <SelectTrigger id="especialidade">
                      <SelectValue placeholder="Selecione a especialidade" />
                    </SelectTrigger>
                    <SelectContent>
                      {especialidades.map((esp) => (
                        <SelectItem key={esp} value={esp}>
                          {esp}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="transcricao">Transcrição da Consulta</Label>
                  <Textarea
                    id="transcricao"
                    placeholder="Cole aqui a transcrição do áudio da consulta médica..."
                    value={transcricao}
                    onChange={(e) => setTranscricao(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                </div>

                {/* Prompt Personalizado */}
                <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="prompt-toggle" className="cursor-pointer">
                        Usar Prompt Personalizado
                      </Label>
                    </div>
                    <Switch
                      id="prompt-toggle"
                      checked={usarPromptPersonalizado}
                      onCheckedChange={setUsarPromptPersonalizado}
                    />
                  </div>
                  
                  {usarPromptPersonalizado && (
                    <div className="space-y-2">
                      <Label htmlFor="prompt-personalizado" className="text-sm">
                        Prompt do Sistema
                      </Label>
                      <Textarea
                        id="prompt-personalizado"
                        placeholder="Digite aqui as instruções personalizadas para a IA gerar a anamnese..."
                        value={promptPersonalizado}
                        onChange={(e) => setPromptPersonalizado(e.target.value)}
                        className="min-h-[120px] resize-none text-sm"
                      />
                      <p className="text-xs text-muted-foreground">
                        Dica: Seja específico sobre o formato e conteúdo desejado
                      </p>
                    </div>
                  )}
                </div>

                <Button
                  onClick={handleGerarAnamnese}
                  disabled={isLoading}
                  className="w-full"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Gerando Anamnese...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Gerar Anamnese
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Anamnese Gerada</CardTitle>
                  {anamnese && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopiar}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleBaixar}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
                <CardDescription>
                  {anamnese
                    ? "Revise e edite a anamnese conforme necessário"
                    : "A anamnese gerada aparecerá aqui"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {anamnese ? (
                  <Textarea
                    value={anamnese}
                    onChange={(e) => setAnamnese(e.target.value)}
                    className="min-h-[500px] resize-none font-mono text-sm"
                  />
                ) : (
                  <div className="flex min-h-[500px] items-center justify-center rounded-lg border-2 border-dashed">
                    <div className="text-center">
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Nenhuma anamnese gerada ainda
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Banner IA Prime */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20">
            <CardContent className="p-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-primary">
                  IA Prime - Ensinando IA para Médicos
                </h2>
                <p className="text-xl text-muted-foreground">
                  Do básico ao avançado
                </p>
                <p className="text-lg max-w-2xl mx-auto">
                  Aprenda a dominar Inteligência Artificial aplicada à medicina com nosso programa completo.
                  Transforme sua prática médica com as ferramentas mais modernas do mercado.
                </p>
                <div className="pt-4">
                  <Button
                    size="lg"
                    className="text-lg px-8 py-6"
                    onClick={() => window.open('https://cursoia.med.br', '_blank')}
                  >
                    Saiba Mais sobre o IA Prime
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instagram Feed */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Siga-nos no Instagram</CardTitle>
              <CardDescription className="text-center">
                Acompanhe nossas novidades e conteúdos sobre IA na medicina
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <iframe
                src="https://www.instagram.com/cursoia.med.br/embed"
                className="w-full max-w-[540px] h-[600px] border-0 rounded-lg"
                title="Instagram cursoia.med.br"
                loading="lazy"
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
