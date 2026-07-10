import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "tribemd-digimed-progresso";

type Listener = () => void;
const listeners = new Set<Listener>();

let cache: Set<string> = load();
let snapshot: string[] = Array.from(cache);

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function persist() {
  snapshot = Array.from(cache);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // storage indisponível (modo privado) — progresso vive só em memória
  }
  listeners.forEach(l => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

export const chaveModulo = (trilhaId: string, moduloId: string) => `${trilhaId}/${moduloId}`;

/**
 * Progresso do usuário persistido em localStorage e compartilhado
 * entre todos os componentes da plataforma.
 */
export function useProgresso() {
  const concluidos = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const estaConcluido = useCallback(
    (trilhaId: string, moduloId: string) => concluidos.includes(chaveModulo(trilhaId, moduloId)),
    [concluidos],
  );

  const alternarConclusao = useCallback((trilhaId: string, moduloId: string) => {
    const chave = chaveModulo(trilhaId, moduloId);
    if (cache.has(chave)) cache.delete(chave);
    else cache.add(chave);
    persist();
  }, []);

  const progressoTrilha = useCallback(
    (trilhaId: string, totalModulos: number) => {
      const feitos = concluidos.filter(c => c.startsWith(`${trilhaId}/`)).length;
      return totalModulos === 0 ? 0 : Math.round((feitos / totalModulos) * 100);
    },
    [concluidos],
  );

  const zerarProgresso = useCallback(() => {
    cache = new Set();
    persist();
  }, []);

  return {
    concluidos,
    totalConcluidos: concluidos.length,
    estaConcluido,
    alternarConclusao,
    progressoTrilha,
    zerarProgresso,
  };
}
