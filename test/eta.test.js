const { test } = require("node:test");
const assert = require("node:assert/strict");
const { handle } = require("../src/app");
const { estimateEta } = require("../src/routes/eta");

const get = (url) => handle({ method: "GET", url, headers: {} });

test("estimateEta uses remaining distance", () => {
  const eta = estimateEta({ id: "X", distanceKm: 450, progressKm: 0 }, new Date("2026-01-01T00:00:00Z"));
  assert.equal(eta.remainingKm, 450);
  assert.equal(eta.etaHours, 10);
  assert.equal(eta.eta, "2026-01-01T10:00:00.000Z");
});

test("ETA endpoint for in-transit shipment", async () => {
  const res = await get("/api/shipments/SHP-1001/eta");
  assert.equal(res.status, 200);
  assert.equal(res.body.remainingKm, 810);
});

test("ETA endpoint for delivered shipment", async () => {
  const res = await get("/api/shipments/SHP-1003/eta");
  assert.equal(res.status, 200);
  assert.equal(res.body.delivered, true);
});

test("ETA endpoint for unknown shipment", async () => {
  const res = await get("/api/shipments/NOPE/eta");
  assert.equal(res.status, 404);
});
