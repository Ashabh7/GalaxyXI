import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { startDraft, getDraftDetails } from "../services/draft.service.js";

export async function createNewDraft(req: AuthenticatedRequest, res: Response) {
  try {
    const formationId = Number(req.body.formationId);
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const draft = await startDraft(userId, formationId);

    return res.status(201).json({
      success: true,
      message: "Draft created successfully.",
      data: draft,
    });
  } catch (error) {
    if (error instanceof Error) {
      const errors: Record<string, { status: number; message: string }> = {
        INVALID_FORMATION_ID: {
          status: 400,
          message: "Invalid formation ID.",
        },
        USER_NOT_FOUND: {
          status: 404,
          message: "User not found.",
        },
        FORMATION_NOT_FOUND: {
          status: 404,
          message: "Formation not found.",
        },
      };

      const knownError = errors[error.message];

      if (knownError) {
        return res.status(knownError.status).json({
          success: false,
          message: knownError.message,
        });
      }
    }

    console.error("Draft creation failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create draft.",
    });
  }
}

export async function getDraft(
  req: AuthenticatedRequest,
  res: Response
) {
  try {
    const draftId = Number(req.params.draftId);
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
    }

    const draft = await getDraftDetails(draftId, userId);

    return res.status(200).json({
      success: true,
      data: draft,
    });

  } catch (error) {
    if (error instanceof Error) {
      const errors: Record<
        string,
        { status: number; message: string }
      > = {
        INVALID_DRAFT_ID: {
          status: 400,
          message: 'Invalid draft ID.',
        },
        DRAFT_NOT_FOUND: {
          status: 404,
          message: 'Draft not found.',
        },
        FORMATION_NOT_FOUND: {
          status: 404,
          message: 'Formation not found.',
        },
      };

      const knownError = errors[error.message];

      if (knownError) {
        return res.status(knownError.status).json({
          success: false,
          message: knownError.message,
        });
      }
    }

    console.error('Fetching draft failed:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch draft.',
    });
  }
}