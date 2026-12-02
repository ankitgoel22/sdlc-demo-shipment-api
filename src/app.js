// Shipment tracking API — tiny, dependency-free service used to demo the SDLC pipeline.
// Routes in src/routes/*.js and middleware in src/middleware/*.js are auto-loaded,
// so a feature can be added by dropping in a new file.
const fs = require("node:fs");
const path = require("node:path");

const VERSION = process.env.APP_VERSION || "dev";

function loadModules(dir) {
  const full = path.join(__dirname, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".js"))
    .sort()
    .map((f) => require(path.join(full, f)));
}

const middleware = loadModules("middleware"); // each: async (req) => void
const routes = [
  { method: "GET", pattern: /^\/health\/ready$/, handler: () => ({ status: 200, body: { status: "ok" } }) },
  { method: "GET", pattern: /^\/api\/version$/, handler: () => ({ status: 200, body: { version: VERSION } }) },
  ...loadModules("routes").flat(),
];

// Core request handler, independent of the HTTP server so it can be unit-tested.
async function handle(req) {
  for (const mw of middleware) await mw(req);
  const urlPath = req.url.split("?")[0];
  for (const route of routes) {
    if (route.method !== req.method) continue;
    const match = urlPath.match(route.pattern);
    if (match) return route.handler(req, match.slice(1));
  }
  return { status: 404, body: { error: "not found" } };
}

module.exports = { handle, VERSION };
