import { describe, it, expect } from 'bun:test';
import { PrismaService } from './prisma.service';

describe('PrismaService', () => {
  it('connects on module init and disconnects on module destroy', async () => {
    const service = new PrismaService();
    let connectCalls = 0;
    let disconnectCalls = 0;

    service.$connect = async () => {
      connectCalls += 1;
    };
    service.$disconnect = async () => {
      disconnectCalls += 1;
    };

    await service.onModuleInit();
    await service.onModuleDestroy();

    expect(connectCalls).toBe(1);
    expect(disconnectCalls).toBe(1);
  });
});
