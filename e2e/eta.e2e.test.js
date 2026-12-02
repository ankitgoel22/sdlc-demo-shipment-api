const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = process.env.BASE_URL || "http://localhost:8080";

test("ETA is available for an in-transit shipment", async () => {
  const res = await fetch(`${BASE_URL}/api/shipments/SHP-1002/eta`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.etaHours > 0);
});
