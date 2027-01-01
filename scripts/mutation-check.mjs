// Mutacao real do nucleo (A83): mutants de fonte em copia temporaria
// precisam morrer na suite; break 100, mutant vivo reprova.
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const thresholds = { break: 100 };
const mutants = [
  { nome: "recorde de 14/12 alterado", de: "112186", para: "112187" },
  { nome: "projecao de janeiro sem 8,1%", de: "1.081", para: "1.0" },
  { nome: "participacao do Sudeste trocada", de: "0.58", para: "0.40" },
  { nome: "media diaria igual ao pico", de: "demanda*0.82", para: "demanda*1.0" },
];
let mortos = 0;
for (const m of mutants) {
  const dir = mkdtempSync(join(tmpdir(), "demanda-mutant-"));
  cpSync("src", join(dir, "src"), { recursive: true });
  cpSync("tests", join(dir, "tests"), { recursive: true });
  const alvo = join(dir, "src/core.js");
  const fonte = readFileSync(alvo, "utf8");
  if (!fonte.includes(m.de)) { console.error(`mutant sem alvo: ${m.nome}`); continue; }
  writeFileSync(alvo, fonte.replace(m.de, m.para));
  const r = spawnSync(process.execPath, ["--test", "tests/core.test.mjs", "tests/antecipatorios.test.mjs"],
    { cwd: dir, encoding: "utf8", timeout: 60000 });
  if (r.status !== 0) { mortos += 1; console.log(`MORTO: ${m.nome}`); }
  else console.error(`VIVO: ${m.nome}`);
}
const score = Math.round((mortos / mutants.length) * 100);
console.log(`mutacao: ${mortos}/${mutants.length} mutants mortos, score ${score} de break ${thresholds.break}`);
process.exit(score >= thresholds.break ? 0 : 1);
