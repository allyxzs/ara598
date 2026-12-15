// ARA 598 — Ciência Cidadã: caderno de campo local.
import { readFileSync } from "node:fs";
import { analisar, exportarCSV, VERSAO, type Caderno } from "./ciencia.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

const USO = `ARA 598 — Ciência Cidadã (local e privado)
Uso:
  ara598 demo                     demonstração determinística offline
  ara598 analisar arquivo.json    resume um caderno JSON (exemplo/observacoes.json)
  ara598 csv arquivo.json         exporta as observações em CSV (stdout)
  ara598 grafico                  gráfico SVG no stdout
  ara598 serve                    interface web em http://127.0.0.1:5980
  ara598 --version | --help
Ressalva: não substitui validação científica; proteja locais de espécies sensíveis.
`;

function lerCaderno(caminho: string | undefined): Caderno {
  if (!caminho) throw new Error("uso: ara598 analisar arquivo.json");
  return JSON.parse(readFileSync(caminho, "utf-8")) as Caderno;
}

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara598", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "analisar":
      console.log(JSON.stringify(analisar(lerCaderno(resto[0])), null, 2));
      break;
    case "csv":
      process.stdout.write(exportarCSV(lerCaderno(resto[0])));
      break;
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
