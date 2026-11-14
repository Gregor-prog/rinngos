import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
export default defineConfig([
  ...nextVitals,
  { rules: { '@next/next/no-img-element': 'off' } },
  globalIgnores(['.next/**', 'backend/**', 'node_modules/**', 'playwright-report/**', 'test-results/**']),
]);
