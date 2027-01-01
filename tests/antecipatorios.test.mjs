// Testes antecipatorios (A109): metamorfico, golden e combinatorial
// sobre o recorte de demanda e calor.
import {test} from "node:test"; import assert from "node:assert/strict";
import {DADOS, filtrar, agregar, METRICAS, projecaoJaneiro, analisar} from "../src/core.js";

test("metamorfico: filtrar regiao nunca aumenta o total de linhas", () => {
  for (const regiao of ["Sul", "Nordeste", "Norte", "Sudeste/Centro-Oeste"]) {
    assert.ok(filtrar(DADOS, {região: regiao}).length < DADOS.length);
    assert.equal(filtrar(DADOS, {região: regiao}).length, 31);
  }
});
test("metamorfico: media de demanda fica entre minimo e maximo do recorte", () => {
  const valores = DADOS.map((r) => r.demanda_mw);
  const media = agregar(DADOS, METRICAS[0]);
  assert.ok(media >= Math.min(...valores) && media <= Math.max(...valores), media);
});
test("golden: recorde, projecao e soma regional travados", () => {
  assert.equal(Math.max(...DADOS.map((r) => r.pico_nacional_mw)), 112186);
  assert.equal(projecaoJaneiro(100000), 108100);
  const dia14 = DADOS.filter((r) => r.data === "2026-12-14").reduce((a, r) => a + r.demanda_mw, 0);
  assert.ok(Math.abs(dia14 - 112186) < 10, dia14);
});
test("combinatorial: toda regiao analisa sem quebrar e com pico coerente", () => {
  for (const regiao of ["todas", "Sul", "Nordeste", "Norte", "Sudeste/Centro-Oeste"]) {
    const r = analisar({região: regiao});
    assert.ok(r.título.includes("MW"));
    assert.ok(r.itens.length >= 3);
  }
});
test("rollback de recorte: filtro impossivel devolve vazio, nunca inventa", () => {
  assert.equal(filtrar(DADOS, {região: "Centro-Oeste isolado"}).length, 0);
});
test("golden: media diaria sempre abaixo da demanda do pico", () => {
  for (const r of DADOS) assert.ok(r.media_diaria_mw < r.demanda_mw, r.data);
});
test("combinatorial: agregacao vazia, fmt e filtro todas", async () => {
  const {fmt} = await import("../src/core.js");
  assert.equal(agregar([], METRICAS[0]), 0);
  assert.equal(agregar(DADOS, {id: "demanda_mw", soma: true}),
    DADOS.reduce((a, r) => a + r.demanda_mw, 0));
  assert.match(fmt(112186.4, {soma: true}), /112\.186/);
  assert.equal(fmt(31.25, {soma: false}), "31,3");
  assert.equal(filtrar(DADOS, {região: "todas"}).length, 124);
  assert.equal(filtrar(DADOS, {}).length, 124);
  assert.equal(filtrar(DADOS).length, 124);
});
