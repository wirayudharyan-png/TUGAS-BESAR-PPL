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