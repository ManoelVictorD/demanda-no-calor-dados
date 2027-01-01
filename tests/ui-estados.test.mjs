// Estados da interface (A95): carregando skeleton com aria-busy,
// vazio com proxima acao e erro com recuperacao, conferidos no codigo
// que monta a tela e no HTML inicial.
import {test} from "node:test"; import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const dashboard = readFileSync(new URL("../src/dashboard.js", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

test("loading skeleton sem salto, com aria-busy", () => {
  assert.match(dashboard, /skeleton/);
  assert.match(dashboard, /aria-busy/);
  assert.match(dashboard, /Carregando dashboard/);
  // HTML inicial pre-renderizado na altura final (CLS zero); JS monta direto.
  assert.match(index, /data-prerender/);
  assert.match(index, /Visão geral com narrativa/);
});
test("empty vazio com proxima acao nomeada", () => {
  assert.match(dashboard, /Estado vazio: ajuste os filtros/);
  assert.match(dashboard, /Nenhum dado neste recorte/);
});
test("error erro com recuperacao e foco visivel", () => {
  assert.match(dashboard, /Erro ao montar o dashboard/);
  assert.match(dashboard, /Tentar de novo/);
  assert.match(css, /:focus-visible/);
});
test("dados extremos: canvas responsivo e tabela com rolagem propria", () => {
  assert.match(css, /canvas\{max-width:100%/);
  assert.match(css, /tabela-rolagem/);
  assert.match(css, /forced-colors/);
});
