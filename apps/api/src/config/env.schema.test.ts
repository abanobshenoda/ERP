import { describe, it, expect } from 'bun:test';
import { validateEnv } from './env.schema';

describe('validateEnv', () => {
  it('validates a complete valid configuration', () => {
    const result = validateEnv({
      NODE_ENV: 'production',
      PORT: '5000',
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/bme_erp',
      CORS_ORIGIN: 'https://erp.bme.com',
      REDIS_HOST: 'redis',
      REDIS_PORT: '6380',
    });

    expect(result).toEqual({
      NODE_ENV: 'production',
      PORT: 5000,
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/bme_erp',
      CORS_ORIGIN: 'https://erp.bme.com',
      REDIS_HOST: 'redis',
      REDIS_PORT: 6380,
    });
  });

  it('applies defaults for optional environment variables', () => {
    const result = validateEnv({
      DATABASE_URL: 'postgresql://bme_user:bme_password@localhost:5432/bme_erp',
    });

    expect(result.NODE_ENV).toBe('development');
    expect(result.PORT).toBe(4000);
    expect(result.CORS_ORIGIN).toBe('http://localhost:3000');
    expect(result.REDIS_HOST).toBe('localhost');
    expect(result.REDIS_PORT).toBe(6379);
  });

  it('throws when DATABASE_URL is missing or empty', () => {
    expect(() => validateEnv({})).toThrow('Invalid environment configuration');
    expect(() => validateEnv({ DATABASE_URL: '' })).toThrow('Invalid environment configuration');
  });

  it('throws when PORT or NODE_ENV is invalid', () => {
    expect(() =>
      validateEnv({
        DATABASE_URL: 'postgresql://user:pass@localhost:5432/bme_erp',
        PORT: '99999',
      })
    ).toThrow('Invalid environment configuration');

    expect(() =>
      validateEnv({
        DATABASE_URL: 'postgresql://user:pass@localhost:5432/bme_erp',
        NODE_ENV: 'staging',
      })
    ).toThrow('Invalid environment configuration');
  });
});
