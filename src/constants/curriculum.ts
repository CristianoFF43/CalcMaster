export const phases = [
  { id: 1, title: 'Fase 1 — Fundações', free: true },
  { id: 2, title: 'Fase 2 — Expansão', free: false },
  { id: 3, title: 'Fase 3 — Integração', free: false },
  { id: 4, title: 'Fase 4 — Domínio', free: false },
]

export const stageMeta = [
  { id: 1, name: 'Aprender', gate: '—' },
  { id: 2, name: 'Prática Guiada', gate: '≥ 80%' },
  { id: 3, name: 'Prática Independente', gate: '≥ 85%' },
  { id: 4, name: 'Speed Challenge', gate: 'Opcional' },
  { id: 5, name: 'Prática Mista', gate: 'Spaced repetition' },
]

export const levelTable = [
  { level: 1, xp: 0, title: 'Iniciante' },
  { level: 2, xp: 200, title: 'Calculador' },
  { level: 3, xp: 500, title: 'Veloz' },
  { level: 4, xp: 1000, title: 'Estrategista' },
  { level: 5, xp: 2000, title: 'Expert' },
  { level: 6, xp: 4000, title: 'Mestre' },
  { level: 7, xp: 8000, title: 'Grão-Mestre' },
  { level: 8, xp: 15000, title: 'Lenda' },
]

export const xpByAction = {
  lessonComplete: 20,
  moduleComplete: 50,
  perfectScoreBonus: 15,
  speedChallenge: 30,
  speedRecordBonus: 20,
  reviewComplete: 25,
  streakBase: 10,
  achievementUnlock: 100,
}
