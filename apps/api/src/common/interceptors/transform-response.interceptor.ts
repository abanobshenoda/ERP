import { Injectable } from '@nestjs/common';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { map } from 'rxjs/operators';
import type { Observable } from 'rxjs';
import type { ApiMeta, ApiSuccessResponse } from '../interfaces/api-response.interface';

interface PaginatedPayload<T> {
  data: T;
  meta: ApiMeta | Record<string, unknown>;
}

function isPaginatedPayload<T>(value: unknown): value is PaginatedPayload<T> {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return 'data' in value && 'meta' in value && Object.keys(value).length === 2;
}

/**
 * Wraps all successful controller responses in a standard API envelope.
 */
@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<T, ApiSuccessResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<ApiSuccessResponse<T>> {
    return next.handle().pipe(
      map((payload) => {
        const timestamp = new Date().toISOString();

        if (isPaginatedPayload<T>(payload)) {
          return {
            success: true as const,
            data: payload.data,
            meta: payload.meta,
            timestamp,
          };
        }

        return {
          success: true as const,
          data: payload,
          timestamp,
        };
      })
    );
  }
}
