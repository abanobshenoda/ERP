import { describe, it, expect } from 'bun:test';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns status ok with a valid ISO timestamp', () => {
    const controller = new HealthController();
    const result = controller.check();

    expect(result.status).toBe('ok');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });
});
