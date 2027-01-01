import { Router } from 'express';

import {
  createNewDraft,
  getDraft,
} from '../controllers/draft.controller.js';

import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', authenticate, createNewDraft);

router.get('/:draftId', authenticate, getDraft);

export default router;