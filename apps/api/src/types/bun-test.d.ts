declare module 'bun:test' {
  export function describe(name: string, fn: () => void | Promise<void>): void;
  export function it(name: string, fn: () => void | Promise<void>): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export function beforeAll(fn: () => void | Promise<void>): void;
  export function afterAll(fn: () => void | Promise<void>): void;
  export function beforeEach(fn: () => void | Promise<void>): void;
  export function afterEach(fn: () => void | Promise<void>): void;

  export interface ExpectMatchers<T = unknown> {
    toBe(expected: T): void;
    toEqual(expected: T): void;
    toContain(expected: string): void;
    toBeDefined(): void;
    toBeUndefined(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toThrow(expected?: string | RegExp): void;
    not: ExpectMatchers<T>;
  }

  export function expect<T = unknown>(actual: T): ExpectMatchers<T>;
}
