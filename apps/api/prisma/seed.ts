import { Logger } from '@nestjs/common';
import { PrismaClient, UserStatus } from '@prisma/client';
import { hash } from 'bcryptjs';

const logger = new Logger('PrismaSeed');
const prisma = new PrismaClient();

const BCRYPT_ROUNDS = 12;

async function main(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL?.trim() || 'admin@bme.local';
  const password = process.env.SEED_ADMIN_PASSWORD?.trim() || 'Admin@123456';
  const fullNameAr = process.env.SEED_ADMIN_NAME_AR?.trim() || 'مدير النظام';
  const fullNameEn = process.env.SEED_ADMIN_NAME_EN?.trim() || 'System Administrator';

  const passwordHash = await hash(password, BCRYPT_ROUNDS);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      fullNameAr,
      fullNameEn,
      status: UserStatus.ACTIVE,
      locale: 'ar',
    },
    create: {
      email,
      fullNameAr,
      fullNameEn,
      passwordHash,
      status: UserStatus.ACTIVE,
      locale: 'ar',
    },
  });

  logger.log(`Seeded admin user: ${admin.email} (${admin.id})`);
}

async function runSeed(): Promise<void> {
  try {
    await main();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error(`Database seed failed: ${message}`);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

void runSeed();
