import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootConfig = await import('../../eslint.config.mjs');
const rootConfigArray = rootConfig.default;
const rootConfigObj = rootConfigArray.find(c => c.languageOptions?.parserOptions?.project);
const tseslint = await import('typescript-eslint');

export default [
  {
    files: ['src/**/*.ts', 'prisma/**/*.ts'],
    ignores: ['**/*.test.ts', '**/*.spec.ts'],
    ...rootConfigObj,
    languageOptions: {
      ...rootConfigObj.languageOptions,
      parser: tseslint.parser,
      parserOptions: {
        ...rootConfigObj.languageOptions.parserOptions,
        project: ['./tsconfig.json'],
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      ...rootConfigObj.rules,
      // NestJS emitDecoratorMetadata requires runtime value imports for injected services and DTOs
      '@typescript-eslint/consistent-type-imports': 'off',
    },
  },
];