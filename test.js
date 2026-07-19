const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");

test("uses semantic layout tags instead of div-soup", () => {
  for (const tag of ["<header", "<nav", "<main", "<footer"]) {
    assert.ok(html.includes(tag), `expected ${tag} in the markup`);
  }
});

test("uses article for post content", () => {
  assert.ok(html.includes("<article"));
});
