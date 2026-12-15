// ARA 598 — Ciência Cidadã: observações, projetos coletivos e exportação
// CSV local. Só biblioteca padrão do Node, nenhum dado sai da máquina.

export const VERSAO = "1.0.0";
export const PORTA = 5980;
export const DATA_DEMO = "2026-12-15";
export const RESSALVA =
  "Registro local de observações: não substitui validação científica nem identificação por especialista. Espécies e locais da demo são fictícios; ao compartilhar dados reais, proteja a localização exata de espécies sensíveis e a privacidade dos observadores.";

export interface Observacao {
  id: string;
  especie: string;
  local: string;
  data: string; // AAAA-MM-DD
  quantidade: number;
  observador: string;
  projeto: string;
  metodo?: string;
}

export interface Projeto {
  nome: string;
  metaObservacoes: number;
  descricao?: string;
}

export interface Caderno {
  nome: string;
  projetos: Projeto[];
  observacoes: Observacao[];
}

export interface ResumoProjeto {
  nome: string;
  observacoes: number;
  metaObservacoes: number;
  progresso: number; // %
}

export interface Resumo {
  nome: string;
  totalObservacoes: number;
  totalIndividuos: number;
  riquezaEspecies: number;
  porEspecie: Record<string, number>;
  porLocal: Record<string, number>;
  especieMaisRegistrada: string | null;
  localMaisVisitado: string | null;
  observadores: number;
  periodo: { inicio: string; fim: string } | null;
  projetos: ResumoProjeto[];
  ressalva: string;
}

function arred1(v: number): number {
  return Math.round(v * 10) / 10;
}

export function validar(c: Caderno): void {
  if (!c || typeof c.nome !== "string" || c.nome.trim() === "") throw new Error("caderno sem nome");
  if (!Array.isArray(c.observacoes) || c.observacoes.length === 0) throw new Error("caderno sem observações");
  const ids = new Set<string>();
  for (const o of c.observacoes) {
    if (!o.id || !o.especie || !o.local) throw new Error("observação sem id, espécie ou local");
    if (ids.has(o.id)) throw new Error(`id duplicado: ${o.id}`);
    ids.add(o.id);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.data) || Number.isNaN(Date.parse(o.data)))
      throw new Error(`observação ${o.id} com data inválida: ${o.data}`);
    if (!Number.isInteger(o.quantidade) || o.quantidade <= 0)
      throw new Error(`observação ${o.id} com quantidade inválida: ${o.quantidade}`);
  }
  for (const p of c.projetos ?? []) {
    if (!p.nome || !(p.metaObservacoes > 0)) throw new Error(`projeto inválido: ${p.nome}`);
  }
}

function contagem(chaves: string[]): Record<string, number> {
  const m: Record<string, number> = {};
  for (const k of chaves) m[k] = (m[k] ?? 0) + 1;
  return m;
}

export function maisFrequente(m: Record<string, number>): string | null {
  let melhor: string | null = null;
  for (const k of Object.keys(m).sort()) {
    if (melhor === null || m[k] > m[melhor]) melhor = k;
  }
  return melhor;
}

export function analisar(c: Caderno): Resumo {
  validar(c);
  const porEspecie = contagem(c.observacoes.map((o) => o.especie));
  const porLocal = contagem(c.observacoes.map((o) => o.local));
  const datas = c.observacoes.map((o) => o.data).sort();
  const projetos: ResumoProjeto[] = (c.projetos ?? []).map((p) => {
    const n = c.observacoes.filter((o) => o.projeto === p.nome).length;
    return { nome: p.nome, observacoes: n, metaObservacoes: p.metaObservacoes, progresso: arred1((n / p.metaObservacoes) * 100) };
  });
  return {
    nome: c.nome,
    totalObservacoes: c.observacoes.length,
    totalIndividuos: c.observacoes.reduce((s, o) => s + o.quantidade, 0),
    riquezaEspecies: Object.keys(porEspecie).length,
    porEspecie,
    porLocal,
    especieMaisRegistrada: maisFrequente(porEspecie),
    localMaisVisitado: maisFrequente(porLocal),
    observadores: new Set(c.observacoes.map((o) => o.observador)).size,
    periodo: { inicio: datas[0], fim: datas[datas.length - 1] },
    projetos,
    ressalva: RESSALVA,
  };
}

function escaparCSV(v: string): string {
  return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

// CSV local (separador ;, padrão de planilha em pt-BR), ordenado por data/id.
export function exportarCSV(c: Caderno): string {
  validar(c);
  const linhas = ["id;especie;local;data;quantidade;observador;projeto;metodo"];
  const ordenadas = [...c.observacoes].sort((a, b) => a.data.localeCompare(b.data) || a.id.localeCompare(b.id));
  for (const o of ordenadas) {
    linhas.push([o.id, o.especie, o.local, o.data, String(o.quantidade), o.observador, o.projeto, o.metodo ?? ""].map(escaparCSV).join(";"));
  }
  return linhas.join("\n") + "\n";
}

export function ordenarContagem(m: Record<string, number>): string[] {
  return Object.keys(m).sort((a, b) => m[b] - m[a] || a.localeCompare(b));
}
