import { analisar, ordenarContagem, DATA_DEMO, RESSALVA, type Caderno } from "./ciencia.ts";

// Caderno fictício e fixo da demo (offline, determinístico). Espécies são
// nomes comuns genéricos e locais inventados — nenhum dado real.
export function cadernoDemo(): Caderno {
  return {
    nome: "Caderno de campo do bairro (exemplo fictício)",
    projetos: [
      { nome: "Aves da praça", metaObservacoes: 20, descricao: "Contagem matinal fictícia" },
      { nome: "Borboletas do jardim", metaObservacoes: 10 },
    ],
    observacoes: [
      { id: "OBS-01", especie: "bem-te-vi", local: "Praça central fictícia", data: "2026-12-01", quantidade: 3, observador: "Ana (fictícia)", projeto: "Aves da praça", metodo: "contagem visual" },
      { id: "OBS-02", especie: "sabiá-laranjeira", local: "Praça central fictícia", data: "2026-12-01", quantidade: 2, observador: "Ana (fictícia)", projeto: "Aves da praça", metodo: "contagem visual" },
      { id: "OBS-03", especie: "bem-te-vi", local: "Margem do córrego fictício", data: "2026-12-03", quantidade: 5, observador: "Beto (fictício)", projeto: "Aves da praça", metodo: "contagem visual" },
      { id: "OBS-04", especie: "quero-quero", local: "Campo fictício", data: "2026-12-05", quantidade: 4, observador: "Beto (fictício)", projeto: "Aves da praça", metodo: "contagem visual" },
      { id: "OBS-05", especie: "borboleta-azul (fictícia)", local: "Jardim comunitário fictício", data: "2026-12-06", quantidade: 7, observador: "Clara (fictícia)", projeto: "Borboletas do jardim", metodo: "transecto" },
      { id: "OBS-06", especie: "borboleta-amarela (fictícia)", local: "Jardim comunitário fictício", data: "2026-12-06", quantidade: 3, observador: "Clara (fictícia)", projeto: "Borboletas do jardim", metodo: "transecto" },
      { id: "OBS-07", especie: "bem-te-vi", local: "Praça central fictícia", data: "2026-12-08", quantidade: 2, observador: "Ana (fictícia)", projeto: "Aves da praça", metodo: "contagem visual" },
      { id: "OBS-08", especie: "sabiá-laranjeira", local: "Margem do córrego fictício", data: "2026-12-10", quantidade: 1, observador: "Davi (fictício)", projeto: "Aves da praça", metodo: "escuta" },
      { id: "OBS-09", especie: "borboleta-azul (fictícia)", local: "Horta escolar fictícia", data: "2026-12-12", quantidade: 4, observador: "Clara (fictícia)", projeto: "Borboletas do jardim", metodo: "transecto" },
      { id: "OBS-10", especie: "quero-quero", local: "Campo fictício", data: "2026-12-14", quantidade: 6, observador: "Davi (fictício)", projeto: "Aves da praça", metodo: "contagem visual" },
    ],
  };
}

export function rodarDemo(): string {
  const r = analisar(cadernoDemo());
  let s = "ARA 598 — Ciência Cidadã (demo local, dados fictícios)\n";
  s += `Caderno: ${r.nome} · referência ${DATA_DEMO}\n`;
  s += `Observações: ${r.totalObservacoes} · indivíduos contados: ${r.totalIndividuos} · espécies: ${r.riquezaEspecies} · observadores: ${r.observadores}\n`;
  s += `Período: ${r.periodo?.inicio} a ${r.periodo?.fim}\n`;
  s += "Por espécie (registros):\n";
  for (const e of ordenarContagem(r.porEspecie)) s += `  ${e}: ${r.porEspecie[e]}\n`;
  s += "Por local (registros):\n";
  for (const l of ordenarContagem(r.porLocal)) s += `  ${l}: ${r.porLocal[l]}\n`;
  s += `Espécie mais registrada: ${r.especieMaisRegistrada} · local mais visitado: ${r.localMaisVisitado}\n`;
  for (const p of r.projetos)
    s += `Projeto ${p.nome}: ${p.observacoes}/${p.metaObservacoes} observações (${String(p.progresso).replace(".", ",")}% da meta)\n`;
  s += `Ressalva: ${RESSALVA}\n`;
  return s;
}
