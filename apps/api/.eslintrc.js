module.exports = {
  extends: ['../../.eslintrc.js'],
  rules: {
    // NestJS emitDecoratorMetadata requires runtime value imports for injected services and DTOs
    '@typescript-eslint/consistent-type-imports': 'off',
  },
};
