"use strict";

const { BASE_URL, getApiKey } = require("./config");

/** Membangun URL request ke OpenWeatherMap. */
function buildUrl(city, apiKey) {
  if (!city || !String(city).trim()) {
    throw new Error("Nama kota tidak boleh kosong.");
  }
  const params = new URLSearchParams({
    q: String(city).trim(),
    appid: apiKey,
    units: "metric",
    lang: "id",
  });
  return `${BASE_URL}?${params.toString()}`;
}

/** Memetakan response mentah API menjadi data yang siap ditampilkan. */
function formatWeather(raw) {
  return {
    kota: raw.name,
    negara: raw.sys && raw.sys.country,
    suhu: raw.main.temp,
    terasa: raw.main.feels_like,
    kelembapan: raw.main.humidity,
    kondisi: raw.weather && raw.weather[0] ? raw.weather[0].description : "-",
    angin: raw.wind ? raw.wind.speed : null,
  };
}

/**
 * GET data cuaca satu kota.
 * @param {string} city
 * @param {{apiKey?: string, fetchImpl?: Function}} options
 *   fetchImpl bisa diganti (mock) agar test tidak butuh internet.
 */
async function fetchWeather(city, options = {}) {
  const apiKey = options.apiKey || getApiKey();
  const fetchImpl = options.fetchImpl || fetch;

  const response = await fetchImpl(buildUrl(city, apiKey));
  const body = await response.json();

  if (!response.ok) {
    const err = new Error(body.message || "Gagal mengambil data cuaca.");
    err.status = response.status;
    throw err;
  }
  return { status: response.status, data: formatWeather(body), raw: body };
}

module.exports = { buildUrl, formatWeather, fetchWeather };
