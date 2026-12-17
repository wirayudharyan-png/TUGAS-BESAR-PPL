"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const { getApiKey } = require("../src/config");
const { buildUrl, fetchWeather } = require("../src/weatherClient");

const ROOT = path.join(__dirname, "..");

// Contoh response OpenWeatherMap (mock) agar test tidak butuh internet / API key asli
const MOCK_BODY = {
  name: "Jakarta",
  sys: { country: "ID" },
  main: { temp: 30.5, feels_like: 34.1, humidity: 70 },
  weather: [{ description: "berawan" }],
  wind: { speed: 3.2 },
};

function mockFetch(status, body) {
  return async () => ({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  });
}

// ---------------------------------------------------------------
// TC-01  file exist
// ---------------------------------------------------------------
test("TC-01: file penting proyek harus ada", () => {
  const required = [
    "package.json",
    "src/config.js",
    "src/weatherClient.js",
    "src/server.js",
    "public/index.html",
    ".github/workflows/ci.yml",
  ];
  for (const file of required) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `${file} tidak ditemukan`);
  }
});

// ---------------------------------------------------------------
// TC-02  valid syntax
// ---------------------------------------------------------------
test("TC-02: semua file JavaScript di src/ memiliki syntax valid", () => {
  const dir = path.join(ROOT, "src");
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    assert.doesNotThrow(
      () => execFileSync(process.execPath, ["--check", path.join(dir, file)]),
      `Syntax error pada src/${file}`
    );
  }
});

// ---------------------------------------------------------------
// TC-03  API Key tidak boleh kosong
// ---------------------------------------------------------------
test("TC-03: API Key kosong harus ditolak, API Key terisi diterima", () => {
  assert.throws(() => getApiKey({}), /OPENWEATHER_API_KEY/);
  assert.throws(() => getApiKey({ OPENWEATHER_API_KEY: "   " }), /OPENWEATHER_API_KEY/);
  assert.equal(getApiKey({ OPENWEATHER_API_KEY: "abc123" }), "abc123");
});

// ---------------------------------------------------------------
// TC-04  valid JSON response
// ---------------------------------------------------------------
test("TC-04: response berupa JSON valid dengan field yang diharapkan", async () => {
  const result = await fetchWeather("Jakarta", {
    apiKey: "dummy",
    fetchImpl: mockFetch(200, MOCK_BODY),
  });

  // pastikan bisa di-serialize & di-parse ulang sebagai JSON
  const parsed = JSON.parse(JSON.stringify(result.data));
  for (const field of ["kota", "negara", "suhu", "terasa", "kelembapan", "kondisi", "angin"]) {
    assert.ok(field in parsed, `field "${field}" tidak ada`);
  }
  assert.equal(typeof parsed.suhu, "number");
  assert.equal(parsed.kota, "Jakarta");
});

// ---------------------------------------------------------------
// TC-05  Response code harus 200
// ---------------------------------------------------------------
test("TC-05: response code 200 untuk kota valid", async () => {
  const result = await fetchWeather("Jakarta", {
    apiKey: "dummy",
    fetchImpl: mockFetch(200, MOCK_BODY),
  });
  assert.equal(result.status, 200);
});

// ---------------------------------------------------------------
// Test tambahan (negative case & helper)
// ---------------------------------------------------------------
test("TC-06: kota tidak ditemukan (404) melempar error dengan status 404", async () => {
  await assert.rejects(
    fetchWeather("xyzxyz", {
      apiKey: "dummy",
      fetchImpl: mockFetch(404, { message: "city not found" }),
    }),
    (err) => err.status === 404 && /city not found/.test(err.message)
  );
});

test("TC-07: buildUrl menolak nama kota kosong dan meng-encode parameter", () => {
  assert.throws(() => buildUrl("", "k"), /tidak boleh kosong/);
  const url = buildUrl("Kota Bandung", "k");
  assert.ok(url.includes("q=Kota+Bandung"));
  assert.ok(url.includes("appid=k"));
});
