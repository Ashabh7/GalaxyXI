import {
  findUserById,
  findFormationById,
  createDraft,
  findDraftByIdAndUserId,
  findFormationPositions,
  findDraftSelections,
  findPlayerById,
} from "../repositories/draft.repository.js";

export async function startDraft(userId: number, formationId: number) {
  if (!Number.isInteger(formationId) || formationId <= 0) {
    throw new Error("INVALID_FORMATION_ID");
  }

  const user = await findUserById(userId);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const formation = await findFormationById(formationId);

  if (!formation) {
    throw new Error("FORMATION_NOT_FOUND");
  }

  return createDraft(userId, formationId);
}

export async function getDraftDetails(
  draftId: number,
  userId: number
) {
  if (!Number.isInteger(draftId) || draftId <= 0) {
    throw new Error('INVALID_DRAFT_ID');
  }

  // 1. Find the draft and verify ownership.
  const draft = await findDraftByIdAndUserId(
    draftId,
    userId
  );

  if (!draft) {
    throw new Error('DRAFT_NOT_FOUND');
  }

  // 2. Get the selected formation.
  const formation = await findFormationById(
    draft.formationId
  );

  if (!formation) {
    throw new Error('FORMATION_NOT_FOUND');
  }

  // 3. Fetch formation positions and draft selections.
  const [positions, selections] = await Promise.all([
    findFormationPositions(formation.id),
    findDraftSelections(draft.id),
  ]);

  // 4. Fetch player details for each selection.
  const selectionsWithPlayers = await Promise.all(
    selections.map(async (selection) => {
      const player = await findPlayerById(
        selection.playerId
      );

      return {
        ...selection,
        player,
      };
    })
  );

  // 5. Return the combined draft information.
  return {
    ...draft,
    formation: {
      ...formation,
      positions,
    },
    selections: selectionsWithPlayers,
  };
}