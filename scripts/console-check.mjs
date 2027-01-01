// Console silencioso (A39): abre o dashboard, troca de aba e filtra,
// reprovando qualquer mensagem de console, pageerror ou asset falhado.
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { criarServidorEstatico } from "./servidor-estatico.mjs";

const candidatos = [process.env.CHROMIUM_EXECUTABLE,
  join(homedir(), ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"),
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean);
const executavel = candidatos.find((c) => existsSync(c));
if (!executavel) { console.error("console-check: nenhum Chromium encontrado"); process.exit(1); }
const servidor = criarServidorEstatico();
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${servidor.address().port}/`;
const navegador = await chromium.launch({ executablePath: executavel, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const mensagens = [];
try {
  const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
  pagina.on("console", (m) => mensagens.push(`${m.type()}: ${m.text()}`));
  pagina.on("pageerror", (e) => mensagens.push(`pageerror: ${e.message}`));
  pagina.on("requestfailed", (r) => mensagens.push(`requestfailed: ${r.url()}`));
  pagina.on("response", (r) => { if (r.status() >= 400) mensagens.push(`http ${r.status()}: ${r.url()}`); });
  await pagina.goto(base, { waitUntil: "networkidle" });
  await pagina.getByRole("button", { name: "Ranking e distribuição" }).click();
  await pagina.getByRole("button", { name: "Tabela e metodologia" }).click();
  await pagina.waitForTimeout(200);
} finally {
  await navegador.close();
  servidor.close();
}
if (mensagens.length) { console.error("console NAO silencioso:\n" + mensagens.join("\n")); process.exit(1); }
console.log("console silencioso OK: zero mensagens na abertura e na interacao");
