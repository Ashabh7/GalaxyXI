import { db } from '../prisma/db.js';

export async function findUserByEmail(email: string) {
  return db.orm.public.User
    .where({ email })
    .first();
}

export async function findUserByUsername(username: string) {
  return db.orm.public.User
    .where({ username })
    .first();
}

export async function createUser(data: {
  name: string;
  email: string;
  username: string;
  passwordHash: string;
}) {
  return db.orm.public.User.create(data);
}

export async function findUserById(id: number) {
  return db.orm.public.User
    .where({ id })
    .first();
}