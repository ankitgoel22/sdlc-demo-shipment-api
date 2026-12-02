// FT-311: Estimated time of arrival for an in-transit shipment.
const { findShipment } = require("./shipments");

const AVG_TRUCK_SPEED_KMPH = 45; // blended average incl. halts, from historical trips

function estimateEta(shipment, now = new Date()) {
  const remainingKm = Math.max(shipment.distanceKm - shipment.progressKm, 0);
  const hours = remainingKm / AVG_TRUCK_SPEED_KMPH;
  return {
    id: shipment.id,
    remainingKm,
    etaHours: Math.round(hours * 10) / 10,
    eta: new Date(now.getTime() + hours * 3600 * 1000).toISOString(),
  };
}

module.exports = [
  {
    method: "GET",
    pattern: /^\/api\/shipments\/([^/]+)\/eta$/,
    handler: (_req, [id]) => {
      const shipment = findShipment(id);
      if (!shipment) return { status: 404, body: { error: `shipment ${id} not found` } };
      if (shipment.status === "DELIVERED") return { status: 200, body: { id, delivered: true, etaHours: 0 } };
      return { status: 200, body: estimateEta(shipment) };
    },
  },
];

module.exports.estimateEta = estimateEta;
