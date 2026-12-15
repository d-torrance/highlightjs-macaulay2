## version 0.7.0

- Release date: 2026-12-15
- Declare the package as an ES module (`require` still works on Node 20
  and later)
- Widen the highlight.js peer dependency range to `^11.8.0`
- Run the markup test with mocha against the installed highlight.js
- Test against the oldest supported highlight.js in CI
- Build with a rollup config instead of a custom script
- Update some JavaScript dependencies

## version 0.6.3

- Release date: 2026-11-26
- Update for Macaulay2 1.26.11
- Update my email address
- Update some Javascript dependencies

## version 0.6.2

- Release date: 2026-06-10
- Update for Macaulay2 1.26.06
- Update some JavaScript dependencies

## version 0.6.1

- Release date: 2026-05-30
- Add test to verify that the TypeScript declaration file is compatible with
  highlight.js.

## version 0.6.0

- Release date: 2026-05-13
- Fix TypeScript declaration file to not use module augmentation syntax
- Fix build script to properly await file write operations
- Use highlight.js as a peer dependency
- Fail CI when the generated grammar is out of date

## version 0.5.2

- Release date: 2026-05-10
- Update for Macaulay2 1.26.05
- Update some JavaScript dependencies

## version 0.5.1

- Release date: 2026-04-01
- Update some JavaScript dependencies

## version 0.5.0

- Release date: 2026-01-12
- Stop requiring that we clone the highlight.js repo for building.

## version 0.4.3

- Release date: 2026-01-04
- Fix type of default export in TypeScript declaration file

## version 0.4.2

- Release date: 2026-01-04
- Add "m2" alias

## version 0.4.1

- Release date: 2025-11-16
- Update for Macaulay2 1.25.11

## version 0.4.0

- Release date: 2025-05-16
- Use new generateGrammar function in Style package to generate grammar.
- Update for Macaulay2 1.25.05

## version 0.3.0

- Release date: 2025-03-27
- Add declaration file for TypeScript support

## version 0.2.5

- Release date: 2024-12-27
- Build using highlight.js 11.11.1

## version 0.2.4

- Release date: 2024-12-14
- Build using highlight.js 11.11.0

## version 0.2.3

- Release date: 2024-10-31
- Update for Macaulay2 1.24.11

## version 0.2.2

- Release date: 2024-09-08
- Change "make update" so that it defaults to the master branch. It is
  possible to specify a branch using the BRANCH variable, e.g.,
  "make update BRANCH=development".

## version 0.2.1

- Release date: 2024-07-08
- Build using highlight.js 11.10.0

## version 0.2.0

- Release date: 2024-06-21
- Remove webpack-bundled version. It was an artifact from when we used
  highlight.js in Macaulay2's html documentation.
- Documentation improvements, including information about using Macaulay2 with
  reveal.js.

## version 0.1.13

- Release date: 2024-06-20
- Add Dependabot support and update dependencies.

## version 0.1.12

- Release date: 2024-05-14
- Update for Macaulay2 1.24.05

## version 0.1.11

- Release date: 2024-02-26
- Update for Macaulay2 1.23

## version 0.1.10

- Release date: 2023-08-17
- Update Macaulay2 webpage URL.

## version 0.1.9

- Release date: 2023-06-16
- Include ECMAScript in npm tarball.

## version 0.1.8

- Release date: 2023-06-16
- Distribute ECMAScript module.

## version 0.1.7

- Release date: 2023-06-15
- Update for Macaulay2 1.22.

## version 0.1.6

- Release date: 2022-12-14
- Update for Macaulay2 1.21.

## version 0.1.5

- Release date: 2022-05-16
- Update for Macaulay2 1.20.

## version 0.1.4

- Release date: 2022-02-21
- Now listed as a supported language in main highlight.js repository!
- Add badges to README.
- In webpack bundle, syntax highlight all \<code\> tags and not just ones
  nested inside a \<pre\> tag.

## version 0.1.3

- Release date: 2022-02-20
- Only distribute macaulay2.min.js and not the other files that end up
  in dist/ after running the various build scripts.

## version 0.1.2

- Release date: 2022-02-20
- Add build/test scripts and GitHub actions.

## version 0.1.1

- Release date: 2022-02-18
- Include macaulay2.min.js in the npm package.

## version 0.1.0

- Release date: 2022-02-18
- Initial release
