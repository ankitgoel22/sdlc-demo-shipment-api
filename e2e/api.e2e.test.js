// End-to-end tests: run against a deployed environment over HTTP.
// BASE_URL=http://localhost:8080 node --test "e2e/**/*.test.js"
const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = process.env.BASE_URL || "http://localhost:8080";
const get = async (path) => {
  const res = await fetch(BASE_URL + path);
  return { status: res.status, body: await res.json() };
};

test("service is ready", async () => {
  const res = await get("/health/ready");
  assert.equal(res.status, 200);
});

test("reports the deployed version", async () => {
  const res = await get("/api/version");
  assert.equal(res.status, 200);
  console.log(`deployed version: ${res.body.version}`);
});

test("shipment list and detail flow", async () => {
  const list = await get("/api/shipments");
  assert.equal(list.status, 200);
  const first = list.body.shipments[0];
  const detail = await get(`/api/shipments/${first.id}`);
  assert.equal(detail.status, 200);
  assert.equal(detail.body.id, first.id);
});
