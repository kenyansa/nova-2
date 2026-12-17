import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      // Covers what noUnusedLocals would, without checking files Next.js generates.
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    // Features depend in one direction: plan may use readiness, never the reverse.
    files: ['src/features/readiness/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['@/features/plan/*', '@/app/*'] }],
    },
  },
  {
    files: ['src/components/ui/**', 'src/lib/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['@/features/*', '@/app/*'] }],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'coverage/**', 'next-env.d.ts', 'playwright-report/**']),
]);
