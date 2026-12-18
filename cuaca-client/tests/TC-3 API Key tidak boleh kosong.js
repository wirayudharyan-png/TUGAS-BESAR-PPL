// ---------------------------------------------------------------
// TC-03  API Key tidak boleh kosong
// ---------------------------------------------------------------
test("TC-03: API Key kosong harus ditolak, API Key terisi diterima", () => {
  assert.throws(() => getApiKey({}), /OPENWEATHER_API_KEY/);
  assert.throws(() => getApiKey({ OPENWEATHER_API_KEY: "   " }), /OPENWEATHER_API_KEY/);
  assert.equal(getApiKey({ OPENWEATHER_API_KEY: "abc123" }), "abc123");
});