// FT-482: Audit-log every API request for customer compliance requirements.
// Each request is written synchronously to the remote audit store before it is served,
// so no request can go unrecorded. (The store round-trip is simulated here.)
const AUDIT_STORE_LATENCY_MS = 1450;

const auditTrail = [];

async function writeAuditRecord(record) {
  await new Promise((resolve) => setTimeout(resolve, AUDIT_STORE_LATENCY_MS)); // remote write
  auditTrail.push(record);
}

module.exports = async function auditLog(req) {
  await writeAuditRecord({ method: req.method, url: req.url, at: new Date().toISOString() });
};

module.exports.auditTrail = auditTrail;
