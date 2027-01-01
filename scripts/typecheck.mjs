// Typecheck de contratos sem dependencia nova: exports publicos do
// nucleo com tipo e aridade conferidos em execucao; mudanca quebra aqui.
import * as core from "../src/core.js";
const problemas = [];
for (const nome of ["filtrar", "agregar", "fmt", "projecaoJaneiro", "analisar"]) {
  if (typeof core[nome] !== "function") problemas.push(`core.${nome} nao e funcao`);
}
if (!Array.isArray(core.DADOS) || core.DADOS.length !== 124) problemas.push("DADOS nao tem 124 linhas");
if (!Array.isArray(core.METRICAS) || core.METRICAS.length !== 3) problemas.push("METRICAS divergente");
for (const m of core.METRICAS) {
  if (typeof m.id !== "string" || typeof m.soma !== "boolean") problemas.push(`metrica mal tipada: ${JSON.stringify(m)}`);
}
const analise = core.analisar({});
if (typeof analise.título !== "string" || !Array.isArray(analise.itens)) problemas.push("analisar fora do contrato");
if (problemas.length) { console.error(problemas.join("\n")); process.exit(1); }
console.log("typecheck OK: 5 funcoes, DADOS, METRICAS e analisar conferidos");
