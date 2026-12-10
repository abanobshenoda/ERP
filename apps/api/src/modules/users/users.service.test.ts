import { describe, it, expect } from 'bun:test';
import { NotFoundException } from '@nestjs/common';
import { UserStatus } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import type { PublicUser } from './users.service';

const sampleUser: PublicUser = {
  id: 'cmxhjgy2m0000xh0p1i5rfnz5',
  email: 'admin@bme.local',
  mobile: null,
  fullNameAr: 'مدير النظام',
  fullNameEn: 'System Administrator',
  status: UserStatus.ACTIVE,
  locale: 'ar',
  avatarUrl: null,
  twoFactorOn: false,
  lastLoginAt: null,
  createdAt: new Date('2026-12-10T12:00:00.000Z'),
  updatedAt: new Date('2026-12-10T12:00:00.000Z'),
};

describe('UsersService', () => {
  it('lists users with pagination, search, status filter, and sorting', async () => {
    let capturedArgs: Record<string, unknown> | undefined;

    const mockPrisma = {
      user: {
        findMany: async (args: Record<string, unknown>) => {
          capturedArgs = args;
          return [sampleUser];
        },
        count: async () => 1,
      },
    } as unknown as PrismaService;

    const service = new UsersService(mockPrisma);
    const result = await service.findAll({
      page: 2,
      limit: 10,
      search: 'admin',
      status: UserStatus.ACTIVE,
      sortBy: 'email',
      order: 'asc',
    });

    expect(result.data).toEqual([sampleUser]);
    expect(result.meta).toEqual({ total: 1, page: 2, limit: 10, totalPages: 1 });
    expect(capturedArgs?.skip).toBe(10);
    expect(capturedArgs?.take).toBe(10);
    expect(capturedArgs?.orderBy).toEqual({ email: 'asc' });
  });

  it('throws NotFoundException when user does not exist', async () => {
    const mockPrisma = {
      user: {
        findFirst: async () => null,
      },
    } as unknown as PrismaService;

    const service = new UsersService(mockPrisma);
    let caught: unknown;

    try {
      await service.findOne('non-existent');
    } catch (error: unknown) {
      caught = error;
    }

    expect(caught instanceof NotFoundException).toBe(true);
  });
});

describe('UsersController', () => {
  it('delegates findAll and findOne to UsersService', async () => {
    const mockService = {
      findAll: async () => ({
        data: [sampleUser],
        meta: { total: 1, page: 1, limit: 20, totalPages: 1 },
      }),
      findOne: async () => sampleUser,
    } as unknown as UsersService;

    const controller = new UsersController(mockService);
    const listResult = await controller.findAll({});
    const singleResult = await controller.findOne(sampleUser.id);

    expect(listResult.data).toEqual([sampleUser]);
    expect(singleResult.email).toBe('admin@bme.local');
  });
});
