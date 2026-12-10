import { describe, it, expect } from 'bun:test';
import { BadRequestException, HttpStatus, NotFoundException } from '@nestjs/common';
import type { ArgumentsHost } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { ApiErrorResponse } from '../interfaces/api-response.interface';
import { AllExceptionsFilter } from './all-exceptions.filter';

interface MockResponseCapture {
  statusCode: number | undefined;
  body: ApiErrorResponse | undefined;
}

function createMockHost(url = '/api/v1/users'): {
  host: ArgumentsHost;
  capture: MockResponseCapture;
} {
  const capture: MockResponseCapture = {
    statusCode: undefined,
    body: undefined,
  };

  const mockResponse = {
    status(code: number) {
      capture.statusCode = code;
      return mockResponse;
    },
    json(payload: ApiErrorResponse) {
      capture.body = payload;
      return mockResponse;
    },
  };

  const mockRequest = {
    method: 'GET',
    url,
  };

  const host = {
    switchToHttp: () => ({
      getResponse: () => mockResponse,
      getRequest: () => mockRequest,
    }),
  } as unknown as ArgumentsHost;

  return { host, capture };
}

describe('AllExceptionsFilter', () => {
  const filter = new AllExceptionsFilter();

  it('formats standard HttpException responses', () => {
    const { host, capture } = createMockHost('/api/v1/users/missing');
    filter.catch(new NotFoundException('User not found'), host);

    expect(capture.statusCode).toBe(HttpStatus.NOT_FOUND);
    expect(capture.body?.success).toBe(false);
    expect(capture.body?.error).toEqual({
      statusCode: HttpStatus.NOT_FOUND,
      code: 'NOT_FOUND',
      message: 'User not found',
    });
    expect(capture.body?.path).toBe('/api/v1/users/missing');
  });

  it('formats structured validation errors with details', () => {
    const { host, capture } = createMockHost('/api/v1/users?limit=500');
    filter.catch(
      new BadRequestException({
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: [{ field: 'limit', errors: ['limit must not be greater than 100'] }],
      }),
      host
    );

    expect(capture.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(capture.body?.error).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      details: [{ field: 'limit', errors: ['limit must not be greater than 100'] }],
    });
  });

  it('maps Prisma P2002 unique violation to 409 Conflict', () => {
    const { host, capture } = createMockHost('/api/v1/users');
    const prismaError = new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
      code: 'P2002',
      clientVersion: '5.22.0',
      meta: { target: ['email'] },
    });

    filter.catch(prismaError, host);

    expect(capture.statusCode).toBe(HttpStatus.CONFLICT);
    expect(capture.body?.error).toEqual({
      statusCode: HttpStatus.CONFLICT,
      code: 'UNIQUE_CONSTRAINT_VIOLATION',
      message: 'Resource already exists',
      details: { target: ['email'] },
    });
  });

  it('maps Prisma P2025 record not found to 404 Not Found', () => {
    const { host, capture } = createMockHost('/api/v1/users/123');
    const prismaError = new Prisma.PrismaClientKnownRequestError('Record not found', {
      code: 'P2025',
      clientVersion: '5.22.0',
    });

    filter.catch(prismaError, host);

    expect(capture.statusCode).toBe(HttpStatus.NOT_FOUND);
    expect(capture.body?.error).toEqual({
      statusCode: HttpStatus.NOT_FOUND,
      code: 'RECORD_NOT_FOUND',
      message: 'Requested record was not found',
    });
  });

  it('hides internal details on unexpected errors and returns 500', () => {
    const { host, capture } = createMockHost('/api/v1/health');
    filter.catch(new Error('sensitive db connection string'), host);

    expect(capture.statusCode).toBe(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(capture.body?.error).toEqual({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Internal server error',
    });
  });
});
