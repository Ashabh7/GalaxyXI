import { Router } from 'express';
import { getFormations } from '../controllers/formation.controller.js';

const router = Router();

router.get('/', getFormations);

export default router;