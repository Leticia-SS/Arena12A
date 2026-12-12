import type { Character } from '../../game/types'

export const migueru: Character = {
  id: 'migueru',
  name: 'Migueru',
  title: 'Tamashi User · Tank',
  universe: 'DREAMS',
  portrait: '/characters/migueru-lancelot/portrait.png',
  types: ['Metal'],
  hp: 18,
  sanity: 14,
  speed: 10,
  die: 20,
  armor: 6,
  armorSlows: true,
  passive: 'Tin Man: começa com 6 Armor Tokens, que absorvem dano. Cada 2 tokens tiram 1 de velocidade.',
  tamashi: { name: 'Lancelot', portrait: '/characters/lancelot.png', hp: 10 },

  moves: [
    /* ---------- golpes do Migueru ---------- */
    {
      id: 'sword-slash', name: 'Sword Slash', user: 'self',
      category: 'physical', range: 'close', min: 6, target: 'enemy',
      text: 'Corte de espada (1d4). Crítico: estocada (1d10).',
      onHit: [{ type: 'damage', dice: '1d4' }],
      onCrit: [{ type: 'damage', dice: '1d10' }],
    },
    {
      id: 'shield-slam', name: 'Shield Slam', user: 'self',
      category: 'physical', range: 'shortDash', min: 9, target: 'enemy',
      text: 'Investida com escudo (1d2). Crítico: 1d4. Erro: fica Vulnerável.',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '1d4' }],
      onMiss: [{ type: 'vulnerable', to: 'self' }],
    },
    {
      id: 'withstand', name: 'Withstand', user: 'self',
      category: 'status', range: 'self', min: 12, target: 'defense', defense: 'counter',
      text: 'Defesa (Counter): aguenta um ataque de qualquer alcance.',
    },
    {
      id: 'evoke', name: 'Evoke', user: 'self',
      category: 'status', range: 'self', min: 6, target: 'self',
      text: 'Invoca o Lancelot. Crítico: Quick Action.',
      onHit: [{ type: 'summon' }],
      onCrit: [{ type: 'summon' }, { type: 'quick' }],
    },
    {
      id: 'plate-repairs', name: 'Plate Repairs', user: 'self',
      category: 'status', range: 'self', min: 9, target: 'self', maxArmor: 6,
      text: 'Recupera 1d4 Armor Tokens (só com 6 ou menos). Crítico: Quick Action.',
      onHit: [{ type: 'armor', dice: '1d4' }],
      onCrit: [{ type: 'armor', dice: '1d4' }, { type: 'quick' }],
    },

    /* ---------- golpes do Lancelot (Tamashi) ---------- */
    {
      id: 'sword-spin', name: 'Sword Spin', user: 'tamashi',
      category: 'physical', range: 'mid', min: 12, target: 'enemy',
      text: 'Giro de espada (1d8).',
      onHit: [{ type: 'damage', dice: '1d8' }],
    },
    {
      id: 'shiny-knight', name: 'Shiny Knight', user: 'tamashi',
      category: 'physical', range: 'longDash', min: 15, target: 'enemy',
      text: 'Investida de lança (1d10). Depois, Lancelot fica Vulnerável.',
      onHit: [{ type: 'damage', dice: '1d10' }, { type: 'vulnerable', to: 'self' }],
    },
  ],
}