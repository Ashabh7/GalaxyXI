import { db } from './db.js';

const formations = [
  {
    name: '4-3-3',
    code: '4-3-3',
    description: 'Attacking formation with three forwards.',
    positions: [
      'GK',
      'LB', 'CB', 'CB', 'RB',
      'CM', 'CM', 'CM',
      'LW', 'ST', 'RW',
    ],
  },
  {
    name: '4-4-2',
    code: '4-4-2',
    description: 'Balanced formation with two strikers.',
    positions: [
      'GK',
      'LB', 'CB', 'CB', 'RB',
      'LM', 'CM', 'CM', 'RM',
      'ST', 'ST',
    ],
  },
  {
    name: '4-2-3-1',
    code: '4-2-3-1',
    description: 'Formation with two defensive midfielders.',
    positions: [
      'GK',
      'LB', 'CB', 'CB', 'RB',
      'CDM', 'CDM',
      'LW', 'CAM', 'RW',
      'ST',
    ],
  },
];

async function seedFormations() {
  for (const formationData of formations) {
    const existing = await db.orm.public.Formation
      .where({ code: formationData.code })
      .first();

    if (existing) {
      console.log(`${formationData.name} already exists. Skipping.`);
      continue;
    }

    const formation = await db.orm.public.Formation.create({
      name: formationData.name,
      code: formationData.code,
      description: formationData.description,
    });

    for (const [index, position] of formationData.positions.entries()) {
      await db.orm.public.FormationPosition.create({
        formationId: formation.id,
        position,
        slotNumber: index + 1,
      });
    }

    console.log(`${formationData.name} created successfully.`);
  }
}

seedFormations().catch((error) => {
  console.error('Formation seeding failed:', error);
  process.exitCode = 1;
});