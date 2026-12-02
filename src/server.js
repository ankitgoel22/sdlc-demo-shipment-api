const http = require("node:http");
const { handle, VERSION } = require("./app");

const PORT = Number(process.env.PORT || 8080);

const server = http.createServer(async (req, res) => {
  try {
    const { status, body } = await handle({ method: req.method, url: req.url, headers: req.headers });
    res.writeHead(status, { "content-type": "application/json", "x-app-version": VERSION });
    res.end(JSON.stringify(body));
  } catch (err) {
    console.error(err);
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "internal error" }));
  }
});

server.listen(PORT, () => console.log(`shipment-api ${VERSION} listening on :${PORT}`));

process.on("SIGTERM", () => server.close(() => process.exit(0)));
