import nextPlugin from "@next/eslint-plugin-next";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  ...tseslint.configs.recommended,
  nextPlugin.configs["core-web-vitals"],
  globalIgnores([".next/**", "preview/.next/**", "preview/next-env.d.ts", "out/**", "playwright-report/**", "test-results/**", "next-env.d.ts"]),
]);
