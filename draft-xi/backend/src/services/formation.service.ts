import { getAllFormations } from '../repositories/formation.repository.js';

export async function fetchFormations() {
  return getAllFormations();
}