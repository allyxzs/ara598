import { analisar, ordenarContagem } from "./ciencia.ts";
import { cadernoDemo } from "./demo.ts";

// Gráfico SVG determinístico: registros por espécie e progresso dos projetos.
export function graficoSVG(): string {
  const r = analisar(cadernoDemo());
  const especies = ordenarContagem(r.porEspecie);
  const max = Math.max(...especies.map((e) => r.porEspecie[e]));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="820" height="460" viewBox="0 0 820 460" role="img" aria-label="Observações por espécie da demo do ARA 598">\n`;
  s += `<rect width="820" height="460" fill="#f4f1e2"/>\n`;
  s += `<text x="40" y="48" font-family="Georgia,serif" font-size="26" fill="#2e4a34">ARA 598 — Ciência Cidadã</text>\n`;
  s += `<text x="40" y="74" font-family="Georgia,serif" font-size="14" fill="#5c7263">Registros por espécie no caderno fictício da demo · ${r.totalObservacoes} observações, ${r.totalIndividuos} indivíduos</text>\n`;
  let y = 108;
  for (const e of especies) {
    const largura = Math.round((r.porEspecie[e] / max) * 380);
    s += `<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#2e4a34">${e}</text>\n`;
    s += `<rect x="320" y="${y}" width="380" height="16" rx="3" fill="#dde3c8"/>\n`;
    s += `<rect x="320" y="${y}" width="${largura}" height="16" rx="3" fill="#4e7a3a"/>\n`;
    s += `<text x="712" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="#2e4a34">${r.porEspecie[e]}</text>\n`;
    y += 34;
  }
  y += 16;
  s += `<text x="40" y="${y}" font-family="Georgia,serif" font-size="17" fill="#2e4a34">Progresso dos projetos coletivos</text>\n`;
  y += 18;
  for (const p of r.projetos) {
    const largura = Math.round(Math.min(100, p.progresso) / 100 * 380);
    s += `<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#2e4a34">${p.nome}</text>\n`;
    s += `<rect x="320" y="${y}" width="380" height="16" rx="3" fill="#dde3c8"/>\n`;
    s += `<rect x="320" y="${y}" width="${largura}" height="16" rx="3" fill="#b07d2b"/>\n`;
    s += `<text x="712" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="#2e4a34">${String(p.progresso).replace(".", ",")}%</text>\n`;
    y += 34;
  }
  s += `<text x="40" y="442" font-family="Georgia,serif" font-size="12" fill="#7a8a6d">Dados fictícios. Gráfico gerado pelo próprio ARA 598 (comando grafico).</text>\n</svg>\n`;
  return s;
}
