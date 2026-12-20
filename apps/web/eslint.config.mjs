import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootConfig = await import('../../eslint.config.mjs');
const rootConfigArray = rootConfig.default;
const rootConfigObj = rootConfigArray.find(c => c.languageOptions?.parserOptions?.project);
const tseslint = await import('typescript-eslint');

export default [
  {
    files: ['src/**/*.ts', 'src/**/*.tsx', 'app/**/*.ts', 'app/**/*.tsx'],
    ignores: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '.next/**'],
    ...rootConfigObj,
    languageOptions: {
      ...rootConfigObj.languageOptions,
      parser: tseslint.parser,
      parserOptions: {
        ...rootConfigObj.languageOptions.parserOptions,
        project: ['./tsconfig.eslint.json'],
        tsconfigRootDir: __dirname,
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      ...rootConfigObj.rules,
      '@typescript-eslint/no-explicit-any': 'off',
      'react/no-unescaped-entities': 'off',
    },
  },
];