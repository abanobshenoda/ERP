import { describe, it, expect } from 'bun:test';
import { BadRequestException } from '@nestjs/common';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { createGlobalValidationPipe } from './global-validation.pipe';

class SampleQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

describe('createGlobalValidationPipe', () => {
  const pipe = createGlobalValidationPipe();

  it('transforms valid query values to target DTO types', async () => {
    const result = (await pipe.transform(
      { limit: '25' },
      { type: 'query', metatype: SampleQueryDto }
    )) as SampleQueryDto;

    expect(result.limit).toBe(25);
  });

  it('throws BadRequestException with VALIDATION_ERROR on invalid values or unknown fields', async () => {
    let caught: unknown;

    try {
      await pipe.transform({ limit: '500', extra: 'bad' }, { type: 'query', metatype: SampleQueryDto });
    } catch (error: unknown) {
      caught = error;
    }

    expect(caught instanceof BadRequestException).toBe(true);
    const response = (caught as BadRequestException).getResponse() as {
      code: string;
      message: string;
      details: Array<{ field: string; errors: string[] }>;
    };
    expect(response.code).toBe('VALIDATION_ERROR');
    expect(response.message).toBe('Validation failed');
    expect(response.details.length).toBe(2);
  });
});
