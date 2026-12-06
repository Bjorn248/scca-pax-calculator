import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";

// These rules come from eslint-config-google 0.14.0, with the same values.
// Google archived that package, and ESLint 11 will remove its formatting rules.
// The formatting rules come from ESLint Stylistic (@stylistic/eslint-plugin) at this time.
export default [
  {
    files: ["src/**/*.js"],
    plugins: {
      "@stylistic": stylistic,
    },
    languageOptions: {
      ecmaVersion: 2018,
      // index.html loads common.js as a script, not as an ES module.
      sourceType: "script",
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // Code rules
      "camelcase": ["error", {properties: "never"}],
      "constructor-super": "error",
      "curly": ["error", "multi-line"],
      "guard-for-in": "error",
      "new-cap": "error",
      "no-array-constructor": "error",
      "no-caller": "error",
      "no-extend-native": "error",
      "no-extra-bind": "error",
      "no-invalid-this": "error",
      "no-irregular-whitespace": "error",
      "no-multi-str": "error",
      // Replaces no-new-symbol.
      "no-new-native-nonconstructor": "error",
      "no-new-wrappers": "error",
      // Replaces no-new-object.
      "no-object-constructor": "error",
      "no-this-before-super": "error",
      "no-throw-literal": "error",
      "no-unexpected-multiline": "error",
      "no-unused-vars": ["error", {args: "none"}],
      "no-var": "error",
      "no-with": "error",
      "one-var": ["error", {var: "never", let: "never", const: "never"}],
      "prefer-const": ["error", {destructuring: "all"}],
      "prefer-promise-reject-errors": "error",
      "prefer-rest-params": "error",
      "prefer-spread": "error",

      // Formatting rules
      "@stylistic/arrow-parens": ["error", "always"],
      "@stylistic/block-spacing": ["error", "never"],
      "@stylistic/brace-style": "error",
      // Put a comma after the last item when a list has more than one line.
      "@stylistic/comma-dangle": ["error", "always-multiline"],
      "@stylistic/comma-spacing": "error",
      "@stylistic/comma-style": "error",
      "@stylistic/computed-property-spacing": "error",
      "@stylistic/eol-last": "error",
      "@stylistic/function-call-spacing": "error",
      "@stylistic/generator-star-spacing": ["error", "after"],
      "@stylistic/indent": ["error", 2, {
        CallExpression: {arguments: 2},
        FunctionDeclaration: {body: 1, parameters: 2},
        FunctionExpression: {body: 1, parameters: 2},
        MemberExpression: 2,
        ObjectExpression: 1,
        SwitchCase: 1,
        ignoredNodes: ["ConditionalExpression"],
      }],
      "@stylistic/key-spacing": "error",
      "@stylistic/keyword-spacing": "error",
      "@stylistic/linebreak-style": "error",
      // list-style replaces array-bracket-spacing and object-curly-spacing.
      // It does not permit spaces inside [] and {} on one line.
      // In a multi-line [] or {}, each item must have its own line.
      // Google had no rule for (). Also, list-style rejects "call(a,\n    b)",
      // which the indent rule permits. Thus, () is off.
      "@stylistic/list-style": ["error", {
        singleLine: {spacing: "never"},
        overrides: {
          "{}": {singleLine: {spacing: "never"}},
          "()": "off",
        },
      }],
      "@stylistic/max-len": ["error", {code: 120}],
      "@stylistic/no-mixed-spaces-and-tabs": "error",
      "@stylistic/no-multi-spaces": "error",
      "@stylistic/no-multiple-empty-lines": ["error", {max: 2}],
      "@stylistic/no-tabs": "error",
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/operator-linebreak": ["error", "after"],
      "@stylistic/padded-blocks": ["error", "never"],
      "@stylistic/quote-props": ["error", "consistent"],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/rest-spread-spacing": "error",
      "@stylistic/semi": "error",
      "@stylistic/semi-spacing": "error",
      "@stylistic/space-before-blocks": "error",
      "@stylistic/space-before-function-paren": ["error", {asyncArrow: "always", anonymous: "never", named: "never"}],
      "@stylistic/spaced-comment": ["error", "always"],
      "@stylistic/switch-colon-spacing": "error",
      "@stylistic/yield-star-spacing": ["error", "after"],
    },
  },
];
