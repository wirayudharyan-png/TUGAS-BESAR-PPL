"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { fetchWeather } = require("./weatherClient");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "..", "public");

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/weather") {
    try {
      const result = await fetchWeather(url.searchParams.get("city"));
      return sendJson(res, 200, result.data);
    } catch (err) {
      return sendJson(res, err.status || 500, { error: err.message });
    }
  }

  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return fs.createReadStream(path.join(PUBLIC_DIR, "index.html")).pipe(res);
  }

  sendJson(res, 404, { error: "Not found" });
});

if (require.main === module) {
  server.listen(PORT, () =>
    console.log(`Cuaca Client berjalan di http://localhost:${PORT}`)
  );
}

module.exports = server;
