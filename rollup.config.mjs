// based on tools/lib/language.js from highlight.js repo

import terser from "@rollup/plugin-terser";
import hljsJSON from "highlight.js/package.json" with { type: "json" };

const HEADER = `/*! \`macaulay2\` grammar compiled for Highlight.js ${hljsJSON.version} */`;

const terserOptions = {
  format: {
    max_line_len: 80,
    ascii_only: true,
  },
  compress: {
    ecma: 2015,
    unsafe_arrows: true,
    passes: 2,
    unsafe: true,
    warnings: true,
    dead_code: true,
    toplevel: "funcs",
  },
};

const output = {
  name: "hljsGrammar",
  format: "iife",
  interop: false,
  plugins: [terser(terserOptions)],
};

export default {
  input: "src/languages/macaulay2.js",
  output: [
    {
      ...output,
      file: "dist/macaulay2.min.js",
      banner: `${HEADER}\n(function(){`,
      footer: "hljs.registerLanguage('macaulay2', hljsGrammar);\n})();",
    },
    {
      ...output,
      file: "dist/macaulay2.es.min.js",
      banner: HEADER,
      footer: "export default hljsGrammar;",
    },
  ],
};
