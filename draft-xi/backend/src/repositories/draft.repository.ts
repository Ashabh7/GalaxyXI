import { db } from '../prisma/db.js';

export async function findUserById(id: number) {
  return db.orm.public.User
    .where({ id })
    .first();
}

export async function findFormationById(id: number) {
  return db.orm.public.Formation
    .where({ id })
    .first();
}

export async function createDraft(
  userId: number,
  formationId: number
) {
  return db.orm.public.Draft.create({
    userId,
    formationId,
    status: 'IN_PROGRESS',
  });
}

// Find a draft only if it belongs to the authenticated user.
export async function findDraftByIdAndUserId(
  draftId: number,
  userId: number
) {
  return db.orm.public.Draft
    .where({
      id: draftId,
      userId,
    })
    .first();
}

// Get all positions belonging to a formation.
export async function findFormationPositions(
  formationId: number
) {
  return db.orm.public.FormationPosition
    .where({ formationId })
    .orderBy((position) => position.slotNumber.asc())
    .all();
}

// Get all player selections belonging to a draft.
export async function findDraftSelections(draftId: number) {
  return db.orm.public.DraftSelection
    .where({ draftId })
    .orderBy((selection) => selection.slotNumber.asc())
    .all();
}

// Find an individual player.
export async function findPlayerById(playerId: number) {
  return db.orm.public.Player
    .where({ id: playerId })
    .first();
}