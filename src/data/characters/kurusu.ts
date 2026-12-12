import type { Character } from '../../game/types'

export const kurusu: Character = {
  id: 'kurusu',
  name: 'Kurusu',
  title: 'Tamashi User · Brawler',
  universe: 'DREAMS',
  portrait: '/characters/kurusu-tengu/portrait.png',
  types: ['Mystic'],
  hp: 15,
  sanity: 14,
  speed: 18,
  die: 20,
  armor: 0,
  tamashi: { name: 'Tengu', portrait: '/characters/kurusu-tengu/art.png', hp: 5 },

  moves: [
    /* ---------- golpes do Kurusu ---------- */
    {
      id: 'saber-slash', name: 'Saber Slash', user: 'self',
      category: 'physical', range: 'close', min: 6, target: 'enemy',
      text: 'Corte com o sabre (1d2). Crítico: estocada (1d8).',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '1d8' }],
    },
    {
      id: 'parry', name: 'Parry', user: 'self',
      category: 'physical', range: 'close', min: 12, target: 'defense', defense: 'counter',
      text: 'Defesa (Counter): ignora o dano de um atacante próximo.',
    },
    {
      id: 'evoke', name: 'Evoke', user: 'self',
      category: 'status', range: 'self', min: 6, target: 'self',
      text: 'Invoca o Tengu. Crítico: Quick Action.',
      onHit: [{ type: 'summon' }],
      onCrit: [{ type: 'summon' }, { type: 'quick' }],
    },
    {
      id: 'tricksters-gaze', name: "Trickster's Gaze", user: 'self',
      category: 'status', range: 'mid', min: 6, target: 'enemy',
      text: 'Intimida (1d2 de sanidade) e deixa o alvo Vulnerável. Crítico: 1d4.',
      onHit: [{ type: 'sanity', dice: '1d2' }, { type: 'vulnerable', to: 'target' }],
      onCrit: [{ type: 'sanity', dice: '1d4' }, { type: 'vulnerable', to: 'target' }],
    },
    {
      id: 'mystic-foresee', name: 'Mystic Foresee', user: 'self',
      category: 'status', range: 'self', min: 9, target: 'self',
      text: 'Fica Focused. Crítico: Quick Action.',
      onHit: [{ type: 'focus' }],
      onCrit: [{ type: 'focus' }, { type: 'quick' }],
    },
    {
      id: 'cloak-of-disguise', name: 'Cloak of Disguise', user: 'self',
      category: 'special', range: 'close', min: 12, target: 'defense', defense: 'counter',
      text: 'Defesa (Counter): o atacante fica Vulnerável. Crítico: causa 1d2.',
      onHit: [{ type: 'vulnerable', to: 'target' }],
      onCrit: [{ type: 'vulnerable', to: 'target' }, { type: 'damage', dice: '1d2' }],
    },
    {
      id: 'energy-blast', name: 'Energy Blast', user: 'self',
      category: 'physical', range: 'close', min: 12, target: 'enemy',
      text: 'Rajada de energia (1d4).',
      onHit: [{ type: 'damage', dice: '1d4' }],
    },
    {
      id: 'med-spray', name: 'Med Spray', user: 'self',
      category: 'special', range: 'self', min: 9, target: 'self',
      text: 'Cura 1d2. Crítico: 1d4 e Quick Action.',
      onHit: [{ type: 'heal', dice: '1d2' }],
      onCrit: [{ type: 'heal', dice: '1d4' }, { type: 'quick' }],
    },
    {
      id: 'grappling-hook', name: 'Grappling Hook', user: 'self',
      category: 'physical', range: 'long', min: 9, target: 'enemy',
      text: 'Gancho à distância (1d2). Crítico: Quick Action.',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '1d2' }, { type: 'quick' }],
    },

    /* ---------- golpes do Tengu (Tamashi) ---------- */
    {
      id: 'fan-strike', name: 'Fan Strike', user: 'tamashi',
      category: 'physical', range: 'close', min: 6, target: 'enemy',
      text: 'Golpe de leque (1d2). Crítico: alvo Vulnerável.',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '1d2' }, { type: 'vulnerable', to: 'target' }],
    },
    {
      id: 'flight-trick', name: 'Flight Trick', user: 'tamashi',
      category: 'physical', range: 'dash', min: 15, target: 'enemy',
      text: 'Investida inesperada (1d10).',
      onHit: [{ type: 'damage', dice: '1d10' }],
    },
  ],
}