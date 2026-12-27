import {PrismaClient} from '@prisma/client';
const db = new PrismaClient();
const samples = [
  ['Service two split AC units', 'Maintenance', '650', 'Dubai', ['600','625']],
  ['Deep clean a studio apartment', 'Cleaning', '350', 'Sharjah', ['320']],
  ['Move a home office', 'Moving', '1200', 'Abu Dhabi', []]
];
try {
  await db.$transaction(async tx => {
    await tx.$executeRaw`LOCK TABLE requests IN SHARE ROW EXCLUSIVE MODE`;
    if (await tx.request.count()) return;
    for (const [title, category, budget, city, amounts] of samples) {
      await tx.request.create({data: {title, category, budget, city,
        quotes: {create: amounts.map(amount => ({amount}))}}});
    }
  });
} finally {
  await db.$disconnect();
}
