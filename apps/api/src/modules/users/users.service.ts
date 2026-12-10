import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma, UserStatus } from '@prisma/client';
import type { ApiMeta } from '../../common/interfaces/api-response.interface';
import { PrismaService } from '../../prisma/prisma.service';
import type { ListUsersQueryDto, UserSortField } from './dto/list-users-query.dto';

export interface PublicUser {
  id: string;
  email: string;
  mobile: string | null;
  fullNameAr: string;
  fullNameEn: string | null;
  status: UserStatus;
  locale: string;
  avatarUrl: string | null;
  twoFactorOn: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedUsersResult {
  data: PublicUser[];
  meta: ApiMeta;
}

const USER_PUBLIC_SELECT = {
  id: true,
  email: true,
  mobile: true,
  fullNameAr: true,
  fullNameEn: true,
  status: true,
  locale: true,
  avatarUrl: true,
  twoFactorOn: true,
  lastLoginAt: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

@Injectable()
export class UsersService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async findAll(query: ListUsersQueryDto): Promise<PaginatedUsersResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const sortBy: UserSortField = query.sortBy ?? 'createdAt';
    const order = query.order ?? 'desc';
    const search = query.search?.trim();

    const where: Prisma.UserWhereInput = {
      deletedAt: null,
      ...(query.status ? { status: query.status } : {}),
      ...(search
        ? {
            OR: [
              { email: { contains: search, mode: 'insensitive' } },
              { fullNameAr: { contains: search, mode: 'insensitive' } },
              { fullNameEn: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        select: USER_PUBLIC_SELECT,
        orderBy: { [sortBy]: order },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: total === 0 ? 1 : Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<PublicUser> {
    const user = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      select: USER_PUBLIC_SELECT,
    });

    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }

    return user;
  }
}
