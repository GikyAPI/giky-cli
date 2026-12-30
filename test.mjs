import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), "giky-cli.mjs");

test("giky --help and models work standalone with zero external deps", async () => {
  const { stdout: helpOut } = await execFileAsync(process.execPath, [CLI, "--help"]);
  assert.match(helpOut, /giky/);

  const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/api/catalog") {
      res.end(JSON.stringify({ models: [{ slug: "seedance-2-0-fast", name: "Seedance 2.0 Fast", kind: "video", generationAvailable: true, capabilities: ["text-to-video"] }] }));
      return;
    }
    res.statusCode = 404;
    res.end("{}");
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address();
  try {
    const { stdout: out } = await execFileAsync(process.execPath, [CLI, "models", "--base-url", `http://127.0.0.1:${port}`, "--json"]);
    const parsed = JSON.parse(out);
    assert.ok(JSON.stringify(parsed).includes("seedance-2-0-fast"));
  } finally {
    server.close();
  }
});
