import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { analisar, exportarCSV, PORTA, type Caderno } from "./ciencia.ts";
import { cadernoDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

function json(res: ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

function lerCorpo(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let dados = "";
    req.on("data", (c) => (dados += c));
    req.on("end", () => resolve(dados));
    req.on("error", reject);
  });
}

export function criarServidor() {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (url.pathname === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_HTML);
      } else if (url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara598", porta: PORTA });
      } else if (url.pathname === "/api/demo") {
        const c = cadernoDemo();
        json(res, 200, { resumo: analisar(c), observacoes: c.observacoes });
      } else if (url.pathname === "/api/analisar" && req.method === "POST") {
        const corpo = JSON.parse(await lerCorpo(req)) as { caderno: Caderno };
        json(res, 200, analisar(corpo.caderno));
      } else if (url.pathname === "/api/csv" && req.method === "POST") {
        const corpo = JSON.parse(await lerCorpo(req)) as { caderno: Caderno };
        res.writeHead(200, { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=observacoes.csv" });
        res.end(exportarCSV(corpo.caderno));
      } else if (url.pathname.startsWith("/api/")) {
        json(res, 405, { erro: "método ou rota não suportada" });
      } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("não encontrado");
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 598 em http://127.0.0.1:${PORTA} (só localhost; Ctrl+C para parar)`);
  });
}
