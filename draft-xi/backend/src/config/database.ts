import { db } from '../prisma/db.js';

export async function checkDatabaseConnection(): Promise<void> {
  await db.orm.public.User
    .where({ id: -1 })
    .first();
}