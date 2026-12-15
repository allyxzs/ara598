import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, exportarCSV, validar } from "../src/ciencia.ts";
import { cadernoDemo, rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo determinística e resumo conferido", () => {
  assert.equal(rodarDemo(), rodarDemo());
  const r = analisar(cadernoDemo());
  assert.equal(r.totalObservacoes, 10);
  assert.equal(r.totalIndividuos, 37);
  assert.equal(r.riquezaEspecies, 5);
  assert.equal(r.observadores, 4);
  assert.equal(r.porEspecie["bem-te-vi"], 3);
  assert.equal(r.especieMaisRegistrada, "bem-te-vi");
  assert.equal(r.localMaisVisitado, "Praça central fictícia");
  assert.deepEqual(r.periodo, { inicio: "2026-12-01", fim: "2026-12-14" });
  assert.equal(r.projetos[0].progresso, 35);
  assert.equal(r.projetos[1].progresso, 30);
});

test("CSV local ordenado, com cabeçalho e escape", () => {
  const csv = exportarCSV(cadernoDemo());
  const linhas = csv.trimEnd().split("\n");
  assert.equal(linhas.length, 11);
  assert.equal(linhas[0], "id;especie;local;data;quantidade;observador;projeto;metodo");
  assert.ok(linhas[1].startsWith("OBS-01;bem-te-vi;"));
  const comPontoVirgula = cadernoDemo();
  comPontoVirgula.observacoes[0].local = "Praça; fundos";
  assert.ok(exportarCSV(comPontoVirgula).includes('"Praça; fundos"'));
});

test("validação rejeita duplicado, quantidade e data inválidas", () => {
  const dup = cadernoDemo();
  dup.observacoes.push({ ...dup.observacoes[0] });
  assert.throws(() => validar(dup), /duplicado/);
  const qtd = cadernoDemo();
  qtd.observacoes[0].quantidade = 0;
  assert.throws(() => validar(qtd), /quantidade/);
  const data = cadernoDemo();
  data.observacoes[0].data = "01/12/2026";
  assert.throws(() => validar(data), /data inválida/);
});

test("gráfico determinístico", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("ARA 598"));
});
