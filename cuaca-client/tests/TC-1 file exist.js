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