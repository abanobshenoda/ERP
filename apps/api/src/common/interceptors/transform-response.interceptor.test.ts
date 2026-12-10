import { describe, it, expect } from 'bun:test';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { TransformResponseInterceptor } from './transform-response.interceptor';

describe('TransformResponseInterceptor', () => {
  const mockContext = {} as ExecutionContext;

  it('wraps a plain payload in the standard success envelope', async () => {
    const interceptor = new TransformResponseInterceptor<{ status: string }>();
    const handler: CallHandler<{ status: string }> = {
      handle: () => of({ status: 'ok' }),
    };

    const result = await lastValueFrom(interceptor.intercept(mockContext, handler));

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ status: 'ok' });
    expect(result.meta).toBeUndefined();
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });

  it('unwraps paginated { data, meta } payloads without double nesting', async () => {
    const interceptor = new TransformResponseInterceptor<string[]>();
    const meta = { total: 1, page: 1, limit: 20, totalPages: 1 };
    const handler = {
      handle: () => of({ data: ['admin'], meta }),
    } as unknown as CallHandler<string[]>;

    const result = await lastValueFrom(interceptor.intercept(mockContext, handler));

    expect(result.success).toBe(true);
    expect(result.data).toEqual(['admin']);
    expect(result.meta).toEqual(meta);
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });
});
