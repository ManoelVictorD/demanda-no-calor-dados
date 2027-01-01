// Servidor estatico minimo para os gates visuais locais e do CI.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".csv": "text/csv",
  ".svg": "image/svg+xml", ".png": "image/png", ".txt": "text/plain",
  ".xml": "application/xml", ".webmanifest": "application/manifest+json" };

export function criarServidorEstatico(raiz = process.cwd()) {
  return createServer(async (req, res) => {
    try {
      let caminho = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      if (caminho.endsWith("/")) caminho += "index.html";
      const arquivo = join(raiz, normalize(caminho).replace(/^(\.\.[/\\])+/, ""));
      const corpo = await readFile(arquivo);
      res.writeHead(200, { "content-type": TIPOS[extname(arquivo)] || "application/octet-stream" });
      res.end(corpo);
    } catch {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("nao encontrado");
    }
  });
}
