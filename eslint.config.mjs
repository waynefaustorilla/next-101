import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import stylistic from "@stylistic/eslint-plugin";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      semi: ["error", "always"],
      indent: ["error", 2, { SwitchCase: 1 }],
      quotes: ["error", "double", { allowTemplateLiterals: true }],
      "linebreak-style": ["error", "unix"],
    },
  },
]);