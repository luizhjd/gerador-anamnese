export type TipoSkill = "hard" | "soft";

export type NivelCenario = "iniciante" | "intermediario" | "avancado";

/**
 * Cenário de simulação pronto para ser plugado na área de avatares de
 * treinamento da TribeMD. O JSON exportado segue exatamente esta estrutura.
 */
export interface CenarioAvatar {
  titulo: string;
  /** Persona que o avatar deve interpretar (ex.: médico cético, comprador hospitalar) */
  persona: string;
  contexto: string;
  /** O que o treinando precisa alcançar na simulação */
  objetivo: string;
  /** Objeções e dificuldades que o avatar deve apresentar */
  desafios: string[];
  /** Critérios usados para avaliar o desempenho do treinando */
  criteriosAvaliacao: string[];
  nivel: NivelCenario;
}

export interface Licao {
  titulo: string;
  conteudo: string[];
}

export interface Modulo {
  id: string;
  titulo: string;
  descricao: string;
  tipo: TipoSkill;
  duracaoMin: number;
  objetivos: string[];
  licoes: Licao[];
  cenarioAvatar: CenarioAvatar;
}

export interface Trilha {
  id: string;
  nome: string;
  cargo: string;
  descricao: string;
  /** Nome do ícone (lucide-react) */
  icone: string;
  /** Classes tailwind do gradiente do card */
  gradiente: string;
  competencias: {
    hard: string[];
    soft: string[];
  };
  modulos: Modulo[];
}
