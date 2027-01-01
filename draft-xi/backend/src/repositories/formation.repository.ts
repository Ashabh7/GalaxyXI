import { db } from '../prisma/db.js';

export async function getAllFormations() {
  return db.orm.public.Formation
    .include('positions', (positions) =>
      positions.orderBy((position) => position.slotNumber.asc())
    )
    .orderBy((formation) => formation.name.asc())
    .all();
}