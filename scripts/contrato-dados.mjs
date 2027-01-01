// Contrato de dados do recorte (A132): forma, volume e dominio do
// dataset e da fonte, executado no CI com relatorio no stdout.
// Serie ilustrativa ancorada: o contrato trava a ancora publicada e
// impede numero inventado de entrar sem fonte.
import { readFileSync } from "node:fs";
import { DADOS } from "../src/core.js";

const problemas = [];
const fonte = JSON.parse(readFileSync("data/fonte.json", "utf8"));
if (!fonte.atualizado_em || !fonte.valido_ate) problemas.push("fonte sem atualizado_em/valido_ate");
if (new Date(fonte.valido_ate) < new Date()) problemas.push(`fonte vencida em ${fonte.valido_ate}`);
const csv = readFileSync("data/dataset.csv", "utf8").trim().split("\n");
const cabecalho = csv[0].split(";");
const esperado = ["data", "região", "demanda_mw", "pico_nacional_mw", "temperatura", "media_diaria_mw"];
if (JSON.stringify(cabecalho) !== JSON.stringify(esperado)) problemas.push(`cabecalho divergente: ${cabecalho}`);
if (csv.length - 1 !== DADOS.length) problemas.push(`volume csv ${csv.length - 1} != nucleo ${DADOS.length}`);
if (DADOS.length !== 31 * 4) problemas.push(`volume esperado 124 linhas, veio ${DADOS.length}`);
const regioes = new Set(["Sudeste/Centro-Oeste", "Sul", "Nordeste", "Norte"]);
let picoMax = 0;
for (const r of DADOS) {
  if (!regioes.has(r.região)) problemas.push(`regiao fora do dominio: ${r.região}`);
  if (!(r.demanda_mw > 0 && r.demanda_mw <= r.pico_nacional_mw)) problemas.push(`demanda fora do dominio em ${r.data} ${r.região}`);
  if (!(r.temperatura >= 15 && r.temperatura <= 45)) problemas.push(`temperatura fora do dominio em ${r.data}`);
  if (!(r.media_diaria_mw < r.demanda_mw)) problemas.push(`media diaria nao menor que pico em ${r.data} ${r.região}`);
  picoMax = Math.max(picoMax, r.pico_nacional_mw);
}
if (picoMax !== 112186) problemas.push(`ancora publicada divergente: pico maximo ${picoMax} != 112186`);
const dia14 = DADOS.filter((r) => r.data === "2026-12-14").reduce((a, r) => a + r.demanda_mw, 0);
if (Math.abs(dia14 - 112186) >= 10) problemas.push(`soma regional de 14/12 nao fecha o recorde: ${dia14}`);
if (problemas.length) { console.error("contrato de dados REPROVADO:\n" + problemas.join("\n")); process.exit(1); }
console.log(`contrato de dados OK: ${DADOS.length} linhas, 4 regioes, ancora 112186 MW, fonte valida ate ${fonte.valido_ate}`);
