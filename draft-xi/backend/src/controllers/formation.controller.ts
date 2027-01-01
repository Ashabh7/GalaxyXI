import type { Request, Response } from 'express';
import { fetchFormations } from '../services/formation.service.js';

export async function getFormations(
  _req: Request,
  res: Response
) {
  const formations = await fetchFormations();

  res.status(200).json({
    success: true,
    count: formations.length,
    data: formations,
  });
}