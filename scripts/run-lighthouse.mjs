import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { resolve } from "node:path";

const root = process.cwd();
const port = process.env.LIGHTHOUSE_PORT || "4173";
const apiPort = process.env.LIGHTHOUSE_API_PORT || "4174";
const role = process.env.LIGHTHOUSE_ROLE || "doctor";
if (!["doctor", "patient"].includes(role)) {
  throw new Error("LIGHTHOUSE_ROLE must be either doctor or patient.");
}
const url = `http://127.0.0.1:${port}`;
const viteCli = resolve(root, "node_modules", "vite", "bin", "vite.js");
const lighthouseCli = resolve(root, "node_modules", "lighthouse", "cli", "index.js");
const tsxCli = resolve(root, "node_modules", "tsx", "dist", "cli.mjs");

function run(command, args, env = process.env) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(command, args, { cwd: root, env, stdio: "inherit" });
    child.once("error", rejectPromise);
    child.once("exit", (code) => {
      if (code === 0) resolvePromise();
      else rejectPromise(new Error(`${command} exited with code ${code}.`));
    });
  });
}

async function waitFor(urlToCheck, child, label) {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (child.exitCode !== null) {
      throw new Error(`${label} exited with code ${child.exitCode}.`);
    }
    try {
      const response = await fetch(urlToCheck);
      if (response.ok) return;
    } catch {
      await delay(500);
    }
  }
  throw new Error(`${label} did not become ready at ${urlToCheck}.`);
}

const api = spawn(process.execPath, [
  tsxCli,
  resolve(root, "scripts", "run-graduation-demo.mjs"),
], {
  cwd: root,
  env: {
    ...process.env,
    DISABLE_HMR: "true",
    DEMO_PORT: apiPort,
    DEMO_DATA_DIR: ".graduation-lighthouse-data",
  },
  stdio: "ignore",
});

let preview;

try {
  await waitFor(`http://localhost:${apiPort}/api/config`, api, "Demo API server");

  const loginResponse = await fetch(`http://localhost:${apiPort}/api/auth/demo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role }),
  });
  if (!loginResponse.ok) {
    throw new Error(`Lighthouse demo login failed with HTTP ${loginResponse.status}.`);
  }
  const cookies = loginResponse.headers.getSetCookie()
    .map((cookie) => cookie.split(";")[0])
    .filter((cookie) => /^(access_token|refresh_token)=/.test(cookie));
  if (cookies.length === 0) {
    throw new Error("Lighthouse demo login did not return authentication cookies.");
  }

  await run(process.execPath, [viteCli, "build"], {
    ...process.env,
    VITE_API_BASE: `http://127.0.0.1:${apiPort}`,
  });

  preview = spawn(process.execPath, [
    viteCli,
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    port,
    "--strictPort",
  ], { cwd: root, env: process.env, stdio: "ignore" });
  await waitFor(url, preview, "Vite preview");

  await run(process.execPath, [
    lighthouseCli,
    url,
    `--extra-headers=${JSON.stringify({ Cookie: cookies.join("; ") })}`,
    "--chrome-flags=--headless --no-sandbox",
    "--only-categories=performance,accessibility,best-practices,seo",
    "--output=json",
    `--output-path=.lighthouse-report-${role}.json`,
  ]);
} finally {
  if (preview && preview.exitCode === null) preview.kill();
  if (api.exitCode === null) api.kill();
}
