import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");
const TEMPO_LIMITE_MS = 30000;

function obterPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, "127.0.0.1", () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${processo.exitCode}). Rode "npm run build" antes?`,
      );
    }

    try {
      await fetch(url, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

function desligarServidor(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
    processo.once("exit", () => {
      clearTimeout(forcar);
      resolve();
    });
    processo.kill("SIGTERM");
  });
}

export default async function setup(projeto) {
  const porta = await obterPortaLivre();
  const urlBase = `http://127.0.0.1:${porta}`;

  const processo = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(porta), "--hostname", "127.0.0.1"],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await aguardarServidor(urlBase, processo);
  } catch (erro) {
    await desligarServidor(processo);
    throw erro;
  }

  projeto.provide("urlBase", urlBase);

  return () => desligarServidor(processo);
}
