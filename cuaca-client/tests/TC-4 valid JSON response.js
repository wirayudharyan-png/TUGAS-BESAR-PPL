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