import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsdoc from "eslint-plugin-jsdoc";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // React Three Fiber is imperative by design: `useFrame` mutates the
    // camera, meshes and materials every tick. That's the supported API,
    // so the React Compiler purity/immutability rules don't apply here.
    files: ["src/components/Three/**/*.tsx"],
    rules: {
      "react-hooks/purity": "off",
      "react-hooks/immutability": "off",
    },
  },

  // ── my-project-standards (frontend profile, TypeScript adaptation) ──
  eslintPluginPrettierRecommended,
  jsdoc.configs["flat/recommended-typescript"],
  {
    settings: { jsdoc: { tagNamePreference: { returns: "returns", augments: "extends" } } },
    rules: {
      // Arrow functions are the norm; anything else must be documented.
      "jsdoc/require-jsdoc": [
        "warn",
        {
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ArrowFunctionExpression: false,
            FunctionExpression: true,
          },
          checkConstructors: false,
        },
      ],
      // TypeScript already carries the types, so a description line is enough.
      "jsdoc/require-param": "off",
      "jsdoc/require-param-description": "off",
      "jsdoc/require-returns-description": "off",
      "jsdoc/require-returns": "off",
    },
  },
  {
    rules: {
      "prettier/prettier": "error",
      "no-console": "warn",
      "max-lines": ["warn", { max: 120, skipComments: true, skipBlankLines: true }],
      // One import block: packages, then `@/` aliases, then relative paths; alphabetical in each.
      "import/order": [
        "warn",
        {
          groups: [["builtin", "external"], "internal", ["parent", "sibling", "index"]],
          pathGroups: [{ pattern: "@/**", group: "internal" }],
          "newlines-between": "never",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
      "sort-imports": ["warn", { ignoreCase: true, ignoreDeclarationSort: true }],
    },
  },
  {
    // Build tooling runs in a terminal; console output is its interface.
    files: ["scripts/**"],
    rules: { "no-console": "off", "max-lines": "off" },
  },
]);

export default eslintConfig;
