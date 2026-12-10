import { Catch, HttpException, HttpStatus, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { Request, Response } from 'express';
import type { ApiErrorDetail, ApiErrorResponse } from '../interfaces/api-response.interface';

interface NormalizedError {
  statusCode: number;
  error: ApiErrorDetail;
}

const STATUS_CODE_MAP: Record<number, string> = {
  [HttpStatus.BAD_REQUEST]: 'BAD_REQUEST',
  [HttpStatus.UNAUTHORIZED]: 'UNAUTHORIZED',
  [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
  [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
  [HttpStatus.CONFLICT]: 'CONFLICT',
  [HttpStatus.UNPROCESSABLE_ENTITY]: 'UNPROCESSABLE_ENTITY',
};

function getDefaultErrorCode(statusCode: number): string {
  return (
    STATUS_CODE_MAP[statusCode] ?? (statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR')
  );
}

function normalizeHttpException(exception: HttpException): NormalizedError {
  const statusCode = exception.getStatus();
  const payload = exception.getResponse();

  if (typeof payload === 'string') {
    return {
      statusCode,
      error: {
        statusCode,
        code: getDefaultErrorCode(statusCode),
        message: payload,
      },
    };
  }

  if (typeof payload === 'object' && payload !== null) {
    const record = payload as Record<string, unknown>;
    const rawMessage = record.message;
    const message = Array.isArray(rawMessage)
      ? 'Validation failed'
      : typeof rawMessage === 'string'
        ? rawMessage
        : exception.message;

    const code = typeof record.code === 'string' ? record.code : getDefaultErrorCode(statusCode);
    const details =
      record.details !== undefined
        ? record.details
        : Array.isArray(rawMessage)
          ? rawMessage
          : undefined;

    return {
      statusCode,
      error: {
        statusCode,
        code,
        message,
        ...(details !== undefined ? { details } : {}),
      },
    };
  }

  return {
    statusCode,
    error: {
      statusCode,
      code: getDefaultErrorCode(statusCode),
      message: exception.message,
    },
  };
}

function normalizePrismaException(
  exception: Prisma.PrismaClientKnownRequestError
): NormalizedError {
  switch (exception.code) {
    case 'P2002':
      return {
        statusCode: HttpStatus.CONFLICT,
        error: {
          statusCode: HttpStatus.CONFLICT,
          code: 'UNIQUE_CONSTRAINT_VIOLATION',
          message: 'Resource already exists',
          ...(exception.meta?.target !== undefined
            ? { details: { target: exception.meta.target } }
            : {}),
        },
      };
    case 'P2025':
      return {
        statusCode: HttpStatus.NOT_FOUND,
        error: {
          statusCode: HttpStatus.NOT_FOUND,
          code: 'RECORD_NOT_FOUND',
          message: 'Requested record was not found',
        },
      };
    case 'P2003':
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        error: {
          statusCode: HttpStatus.BAD_REQUEST,
          code: 'FOREIGN_KEY_VIOLATION',
          message: 'Invalid reference to related record',
        },
      };
    default:
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        error: {
          statusCode: HttpStatus.BAD_REQUEST,
          code: 'DATABASE_ERROR',
          message: 'Database request failed',
        },
      };
  }
}

/**
 * Catches all unhandled exceptions and formats them into the standard API error envelope.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const normalized = this.normalizeException(exception);

    if (normalized.statusCode >= 500) {
      const stack = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(`${request.method} ${request.url} -> ${normalized.statusCode}`, stack);
    } else {
      this.logger.warn(
        `${request.method} ${request.url} -> ${normalized.statusCode} (${normalized.error.code})`
      );
    }

    const body: ApiErrorResponse = {
      success: false,
      error: normalized.error,
      path: request.url,
      timestamp: new Date().toISOString(),
    };

    response.status(normalized.statusCode).json(body);
  }

  private normalizeException(exception: unknown): NormalizedError {
    if (exception instanceof HttpException) {
      return normalizeHttpException(exception);
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      return normalizePrismaException(exception);
    }

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      error: {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Internal server error',
      },
    };
  }
}
