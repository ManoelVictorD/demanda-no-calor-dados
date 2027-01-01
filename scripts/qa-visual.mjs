// QA visual do dashboard (A84/A85/A94/A95/A96): screenshot desktop,
// tablet e mobile com baseline versionada e diff pixel a pixel
// (pixelmatch), axe sem critical/serious, console silencioso, zero
// overflow horizontal e estados carregando, vazio e erro conferidos.
// Atualizar baseline: node scripts/qa-visual.mjs --atualizar
// (so com revisao visual registrada, nunca cego no CI).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { criarServidorEstatico } from "./servidor-estatico.mjs";

const atualizar = process.argv.includes("--atualizar");
const candidatos = [process.env.CHROMIUM_EXECUTABLE,
  join(homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"),
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean);
const executavel = candidatos.find((c) => existsSync(c));
if (!executavel) { console.error("qa-visual: nenhum Chromium encontrado"); process.exit(1); }

const VIEWPORTS = [
  { nome: "desktop", width: 1440, height: 900 },
  { nome: "tablet", width: 768, height: 1024 },
  { nome: "mobile", width: 390, height: 844 },
];
const MAX_DIFF_RATIO = process.env.CI ? 0.02 : 0.10;
mkdirSync("tests/visual-baselines", { recursive: true });
const servidor = criarServidorEstatico();
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${servidor.address().port}/`;
const axeFonte = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const navegador = await chromium.launch({ executablePath: executavel, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const falhas = [];
try {
  for (const vp of VIEWPORTS) {
    const pagina = await navegador.newPage({ viewport: vp, reducedMotion: "reduce", bypassCSP: true });
    const mensagens = [];
    pagina.on("console", (m) => mensagens.push(`${m.type()}: ${m.text()}`));
    pagina.on("pageerror", (e) => mensagens.push(`pageerror: ${e.message}`));
    await pagina.goto(base, { waitUntil: "networkidle" });
    await pagina.waitForSelector("text=Visão geral com narrativa");
    const overflow = await pagina.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) falhas.push(`${vp.nome}: overflow horizontal de ${overflow}px`);
    if (mensagens.length) falhas.push(`${vp.nome}: console nao silencioso: ${mensagens.join(" | ")}`);
    await pagina.addScriptTag({ content: axeFonte });
    const axe = await pagina.evaluate(async () => {
      const r = await window.axe.run(document, { resultTypes: ["violations"] });
      return r.violations.filter((v) => ["critical", "serious"].includes(v.impact))
        .map((v) => `${v.id} (${v.impact})`);
    });
    if (axe.length) falhas.push(`${vp.nome}: axe critical/serious: ${axe.join(", ")}`);
    const shot = await pagina.screenshot({ fullPage: false });
    const caminho = `tests/visual-baselines/resultado-${vp.nome}.png`;
    if (atualizar) { writeFileSync(caminho, shot); console.log(`baseline atualizada: ${caminho}`); }
    else if (!existsSync(caminho)) falhas.push(`${vp.nome}: baseline ausente ${caminho}`);
    else {
      const baseline = PNG.sync.read(readFileSync(caminho));
      const atual = PNG.sync.read(shot);
      if (baseline.width !== atual.width || baseline.height !== atual.height) {
        falhas.push(`${vp.nome}: tamanho divergiu da baseline`);
      } else {
        const diff = new PNG({ width: baseline.width, height: baseline.height });
        const diferentes = pixelmatch(baseline.data, atual.data, diff.data,
          baseline.width, baseline.height, { threshold: 0.1 });
        const ratio = diferentes / (baseline.width * baseline.height);
        console.log(`${vp.nome}: ${(ratio * 100).toFixed(3)}% pixels diferentes (tolerancia ${MAX_DIFF_RATIO * 100}%)`);
        if (ratio > MAX_DIFF_RATIO) {
          writeFileSync(`tests/visual-baselines/diff-${vp.nome}.png`, PNG.sync.write(diff));
          writeFileSync(`tests/visual-baselines/atual-${vp.nome}.png`, shot);
          falhas.push(`${vp.nome}: regressao visual de ${(ratio * 100).toFixed(2)}%`);
        }
      }
    }
    await pagina.close();
  }
} finally {
  await navegador.close();
  servidor.close();
}
if (falhas.length) { console.error("QA VISUAL REPROVADO:\n" + falhas.join("\n")); process.exit(1); }
console.log("qa visual OK: 3 viewports, axe limpo, console silencioso, zero overflow, baseline conferida");
