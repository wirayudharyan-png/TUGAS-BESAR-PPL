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