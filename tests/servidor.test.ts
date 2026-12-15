import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { cadernoDemo } from "../src/demo.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  try {
    await fn(`http://127.0.0.1:${porta}`);
  } finally {
    servidor.close();
  }
}

test("health, demo e página", async () => {
  await comServidor(async (base) => {
    const health = (await (await fetch(`${base}/api/health`)).json()) as any;
    assert.deepEqual(health, { ok: true, agente: "ara598", porta: 5980 });
    const demo = (await (await fetch(`${base}/api/demo`)).json()) as any;
    assert.equal(demo.resumo.totalObservacoes, 10);
    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("Caderno de campo"));
  });
});

test("POST analisar e csv; erro vira 400", async () => {
  await comServidor(async (base) => {
    const r = await fetch(`${base}/api/analisar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caderno: cadernoDemo() }),
    });
    assert.equal(r.status, 200);
    assert.equal(((await r.json()) as any).totalIndividuos, 37);
    const csv = await fetch(`${base}/api/csv`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caderno: cadernoDemo() }),
    });
    assert.equal(csv.status, 200);
    assert.ok((await csv.text()).startsWith("id;especie;"));
    const ruim = await fetch(`${base}/api/analisar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caderno: { nome: "x", projetos: [], observacoes: [] } }),
    });
    assert.equal(ruim.status, 400);
  });
});
