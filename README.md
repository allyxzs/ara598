# ARA 598 — Ciência Cidadã

![Demonstração do ARA 598](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 598">

**Seu caderno de campo local: observações, projetos científicos coletivos e exportação CSV — sem nuvem e sem fingir que é validação científica.**

> ⚠️ **Ressalva importante:** o ARA 598 é um **registro local de observações**. Ele **não substitui validação científica** nem identificação por especialista. Espécies e locais da demo são fictícios; ao compartilhar dados reais, proteja a localização exata de espécies sensíveis e a privacidade dos observadores.

Família ARA 5xx (Agentes de Domínio). Local e privado: roda em `127.0.0.1:5980`, TypeScript com tipos erasáveis no Node 22+ (type stripping nativo), zero dependências, sem CDN e sem mandar dado algum para fora da máquina. Não há integração com plataforma de ciência cidadã ou IA — os registros são os que você anota ou coloca no arquivo JSON, e o CSV sai só para o seu disco.

## O que faz

- **Observações registradas** — espécie, local, data, quantidade, observador(a), projeto e método, com validação (id único, quantidade positiva, data válida).
- **Contagens** — total de observações e de indivíduos, riqueza de espécies, registros por espécie e por local, espécie mais registrada, local mais visitado, nº de observadores e período coberto.
- **Projetos coletivos** — cada projeto tem meta de observações; o agente mostra quantos registros já entraram e o progresso percentual.
- **Exportação CSV local** — separador `;` (padrão de planilha em pt-BR), ordenado por data/id, com escape de campos — pronto para abrir na planilha ou entregar ao projeto, quando você decidir.
- **Interface web** em forma de caderno de campo espiralado, com binóculo, mapa de observações com alfinetes por local, formulário para anotar observação e botão de exportar CSV.
- **Gráfico SVG** gerado pelo próprio código (comando `grafico`), determinístico byte a byte.

## Exemplo conferido (demo)

`./bin/ara598 demo` usa um caderno fictício fixo (referência 2026-12-15) e imprime, entre outras linhas:

```text
Observações: 10 · indivíduos contados: 37 · espécies: 5 · observadores: 4
Período: 2026-12-01 a 2026-12-14
  bem-te-vi: 3
Espécie mais registrada: bem-te-vi · local mais visitado: Praça central fictícia
Projeto Aves da praça: 7/20 observações (35% da meta)
Projeto Borboletas do jardim: 3/10 observações (30% da meta)
```

![Caderno de campo do ARA 598](assets/print.png)

![Gráfico gerado pelo próprio ARA 598](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo, zero dependências).

```bash
./bin/ara598 demo                                # demonstração determinística offline
./bin/ara598 analisar exemplo/observacoes.json   # resume seu caderno JSON
./bin/ara598 csv exemplo/observacoes.json > observacoes.csv
./bin/ara598 grafico > assets/grafico.svg        # regenera o gráfico
./bin/ara598 serve                               # http://127.0.0.1:5980
./bin/ara598 --version
```

O formato do arquivo está em [`exemplo/observacoes.json`](exemplo/observacoes.json): `nome`, `projetos[]` (`nome`, `metaObservacoes`) e `observacoes[]` (`id`, `especie`, `local`, `data`, `quantidade`, `observador`, `projeto`, `metodo` opcional).

## Interface web e API JSON

`./bin/ara598 serve` sobe só em localhost (`127.0.0.1:5980`):

| Rota | O que devolve |
|---|---|
| `GET /` | caderno de campo (mapa com alfinetes + registros + formulário) |
| `GET /api/health` | `{"ok":true,"agente":"ara598","porta":5980}` |
| `GET /api/demo` | resumo + observações do caderno fictício da demo |
| `POST /api/analisar` | `{"caderno": {...}}` → resumo completo (400 se inválido) |
| `POST /api/csv` | `{"caderno": {...}}` → CSV para download local |

## Testes

```bash
make check   # node --test + gráfico byte a byte + demo + exemplo + CSV
```

Testes cobrem o núcleo (contagens, progresso, CSV com escape), validação, gráfico determinístico e o servidor (health/demo/POST/página).

## Privacidade

Tudo roda local: sem rede externa, sem telemetria, sem conta. Compartilhar o CSV é decisão sua — e, para espécies sensíveis, generalize o local antes.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
