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