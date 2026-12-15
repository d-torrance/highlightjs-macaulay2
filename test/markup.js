import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { globSync } from "glob";
import "should";
import hljs from "highlight.js/lib/core";
import macaulay2 from "../dist/macaulay2.es.min.js";

hljs.registerLanguage("macaulay2", macaulay2);

const here = path.dirname(fileURLToPath(import.meta.url));
const expects = globSync(path.join(here, "markup/macaulay2/*.expect.txt"));

describe("macaulay2", () => {
  expects.forEach((filename) => {
    const name = path.basename(filename, ".expect.txt");
    const skipped = name.endsWith(".skip");
    const run = skipped ? it.skip : it;
    run(`should markup ${name}`, () => {
      const source = fs.readFileSync(filename.replace(/\.expect/, ""), "utf8");
      const expected = fs.readFileSync(filename, "utf8");
      hljs
        .highlight(source, { language: "macaulay2" })
        .value.trim()
        .should.equal(expected.trim());
    });
  });
});
