"use strict";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

/**
 * Mengambil API Key dari environment variable.
 * API Key TIDAK boleh kosong; jika kosong akan melempar error.
 * Di lokal: simpan di file .env. Di CI: simpan di GitHub Secret.
 */
function getApiKey(env = process.env) {
  const key = (env.OPENWEATHER_API_KEY || "").trim();
  if (!key) {
    throw new Error(
      "OPENWEATHER_API_KEY belum diatur. Isi di file .env atau GitHub Secret."
    );
  }
  return key;
}

module.exports = { BASE_URL, getApiKey };
