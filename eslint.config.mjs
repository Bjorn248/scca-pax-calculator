import google from "eslint-config-google";
import globals from "globals";

// ESLint 9 removed these two rules. eslint-config-google 0.14.0 (the last release) continues to set them.
// If the config keeps them, ESLint stops with the error "Could not find rule".
const removedRules = new Set(["valid-jsdoc", "require-jsdoc"]);
const googleRules = Object.fromEntries(
    Object.entries(google.rules).filter(([name]) => !removedRules.has(name)),
);

export default [
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: 2018,
      // index.html loads common.js as a script, not as an ES module.
      sourceType: "script",
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      ...googleRules,
      "max-len": ["error", {code: 120}],
      "quotes": ["error", "double"],
    },
  },
];
