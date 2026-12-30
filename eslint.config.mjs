import js from "@eslint/js";
import globals from "globals";

// The build lints the output of the TypeScript plugin (see `lint` in gulpfile.mjs), so the .ts
// modules reach ESLint as plain JavaScript and need no TypeScript parser. Running the ESLint CLI
// directly on the .ts sources is not supported by this config.
export default [
  {
    files: ["src/**/*.ts"],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 2019,
      sourceType: "module",
      globals: { ...globals.browser, ...globals.es2020 },
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-fallthrough": "off",
      "no-inner-declarations": "error",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
];
