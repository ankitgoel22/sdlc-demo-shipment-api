const { test } = require("node:test");
const assert = require("node:assert/strict");
const { handle } = require("../src/app");
const { auditTrail } = require("../src/middleware/audit-log");

test("every request is written to the audit trail", async () => {
  const before = auditTrail.length;
  await handle({ method: "GET", url: "/api/shipments", headers: {} });
  assert.equal(auditTrail.length, before + 1);
  assert.equal(auditTrail.at(-1).url, "/api/shipments");
});
