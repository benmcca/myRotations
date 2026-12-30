"use strict";

const fs = require("fs");
const path = require("path");

const jsApiPath = path.join(
  __dirname,
  "..",
  "node_modules",
  "svgo",
  "lib",
  "svgo",
  "jsAPI.js"
);

if (!fs.existsSync(jsApiPath)) {
  process.exit(0);
}

const original = 'var cssSelect = require(\'css-select\');';
const patched = [
  "var cssSelect = require('css-select');",
  "if (typeof cssSelect !== 'function') {",
  "  var cssSelectSelectAll = cssSelect.selectAll || cssSelect.default;",
  "  cssSelect = Object.assign(cssSelectSelectAll, cssSelect);",
  "}",
].join("\n");

const source = fs.readFileSync(jsApiPath, "utf8");

if (source.includes("cssSelectSelectAll")) {
  process.exit(0);
}

if (!source.includes(original)) {
  throw new Error(
    "Unable to patch svgo css-select import; unexpected jsAPI.js contents."
  );
}

fs.writeFileSync(jsApiPath, source.replace(original, patched));
