// In-memory shipment data (stand-in for a database).
const shipments = [
  { id: "SHP-1001", origin: "Mumbai", destination: "Delhi", distanceKm: 1420, status: "IN_TRANSIT", progressKm: 610 },
  { id: "SHP-1002", origin: "Pune", destination: "Bengaluru", distanceKm: 840, status: "IN_TRANSIT", progressKm: 120 },
  { id: "SHP-1003", origin: "Chennai", destination: "Hyderabad", distanceKm: 630, status: "DELIVERED", progressKm: 630 },
];

const findShipment = (id) => shipments.find((s) => s.id === id);

module.exports = [
  {
    method: "GET",
    pattern: /^\/api\/shipments$/,
    handler: () => ({ status: 200, body: { shipments } }),
  },
  {
    method: "GET",
    pattern: /^\/api\/shipments\/([^/]+)$/,
    handler: (_req, [id]) => {
      const shipment = findShipment(id);
      return shipment
        ? { status: 200, body: shipment }
        : { status: 404, body: { error: `shipment ${id} not found` } };
    },
  },
];

module.exports.findShipment = findShipment;
