const { test } = require("node:test");
const assert = require("node:assert/strict");
const { handle } = require("../src/app");

const get = (url) => handle({ method: "GET", url, headers: {} });

test("health endpoint returns ok", async () => {
  const res = await get("/health/ready");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

test("version endpoint returns a version", async () => {
  const res = await get("/api/version");
  assert.equal(res.status, 200);
  assert.ok(res.body.version);
});

test("lists shipments", async () => {
  const res = await get("/api/shipments");
  assert.equal(res.status, 200);
  assert.ok(res.body.shipments.length >= 3);
});

test("gets a shipment by id", async () => {
  const res = await get("/api/shipments/SHP-1001");
  assert.equal(res.status, 200);
  assert.equal(res.body.origin, "Mumbai");
});

test("unknown shipment returns 404", async () => {
  const res = await get("/api/shipments/NOPE");
  assert.equal(res.status, 404);
});

test("unknown route returns 404", async () => {
  const res = await get("/does-not-exist");
  assert.equal(res.status, 404);
});
