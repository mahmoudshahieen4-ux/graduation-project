import { existsSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { relative, resolve } from "node:path";

const projectRoot = process.cwd();
const demoDataName = process.env.DEMO_DATA_DIR || ".graduation-demo-data";
const demoDataDir = resolve(projectRoot, demoDataName);
const demoDataRelativePath = relative(projectRoot, demoDataDir);
const resetDemoData = process.argv.includes("--reset");
const tsxCli = resolve(projectRoot, "node_modules", "tsx", "dist", "cli.mjs");

if (!existsSync(tsxCli)) {
  console.error("ثبّت الاعتمادات أولاً بتشغيل: npm install");
  process.exit(1);
}

if (resetDemoData) {
  if (!demoDataRelativePath.startsWith(".graduation-") || demoDataRelativePath.startsWith("..")) {
    throw new Error("رفض حذف مسار بيانات تجريبية غير متوقع.");
  }
  rmSync(demoDataDir, { recursive: true, force: true });
}

const port = process.env.DEMO_PORT?.trim() || "3000";
const demoServer = spawn(
  process.execPath,
  [tsxCli, resolve(projectRoot, "server.ts")],
  {
    cwd: projectRoot,
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_ENV: "development",
      DISABLE_MONGODB: "true",
      ENABLE_DEMO: "true",
      DATA_DIR: demoDataDir,
      PORT: port,
      ALLOWED_ORIGINS: [
        `http://localhost:${port}`,
        `http://127.0.0.1:${port}`,
        "http://localhost:4173",
        "http://127.0.0.1:4173",
      ].join(","),
      JWT_SECRET: "graduation-demo-local-secret-never-use-in-production",
      VITE_API_BASE: `http://localhost:${port}`,
    },
  },
);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => demoServer.kill(signal));
}

demoServer.once("error", (error) => {
  console.error("تعذر تشغيل النسخة التجريبية:", error.message);
  process.exitCode = 1;
});

demoServer.once("exit", (code) => {
  process.exitCode = code ?? 0;
});
