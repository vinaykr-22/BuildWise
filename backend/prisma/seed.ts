import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const users = [
    {
      email: 'john@example.com',
      name: 'John Carter',
      password,
      role: 'customer',
    },
    {
      email: 'sarah@premierbuilds.com',
      name: 'Sarah Mitchell',
      password,
      role: 'builder',
    },
    {
      email: 'admin@buildwise.com',
      name: 'Alex Rivera',
      password,
      role: 'admin',
    }
  ];

  for (const u of users) {
    const exists = await prisma.user.findUnique({ where: { email: u.email } });
    if (!exists) {
      await prisma.user.create({ data: u });
    }
  }

  console.log('Database seeded with mock users.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
