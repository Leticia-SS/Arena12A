import type { Character } from '../../game/types'

/* ============================================================
 * Kinoe & Sogenbi — VERSÃO PARCIAL
 * Só estão aqui os golpes que o motor já sabe executar.
 * Faltam (regras ainda não programadas): Hit Me!, Play Nice, Mania,
 * Like a Ghost, Guilt Trip, It's Your Fault, Floating Lights e Play Dead,
 * além das habilidades Masochist e Weights of Guilt (Guilt).
 * O Sogenbi (Tamashi) só entra em campo quando o Play Dead existir.
 * A ficha completa está em seed/characters/kinoe-sogenbi.json.
 * ============================================================ */

export const kinoe: Character = {
  id: 'kinoe',
  name: 'Kinoe',
  title: 'Tamashi User · Prowler',
  universe: 'DREAMS',
  portrait: '/characters/kinoe-sogenbi/portrait.png',
  types: ['Chemya', 'Soul'],
  hp: 14,
  sanity: 11,
  speed: 20,
  die: 20,
  armor: 0,

  moves: [
    {
      id: 'tekko-claws', name: 'Tekko Claws', user: 'self',
      category: 'physical', range: 'shortDash', min: 6, target: 'enemy',
      text: 'Corte com garras (1d2). Crítico: 1d6.',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '1d6' }],
    },
    {
      id: 'cowardly-slash', name: 'Cowardly Slash', user: 'self',
      category: 'physical', range: 'dash', min: 9, target: 'enemy',
      text: 'Ataque (1d2). Crítico: 2d2.',
      onHit: [{ type: 'damage', dice: '1d2' }],
      onCrit: [{ type: 'damage', dice: '2d2' }],
    },
    {
      id: 'claw-block', name: 'Claw Block', user: 'self',
      category: 'physical', range: 'self', min: 12, target: 'defense', defense: 'counter',
      text: 'Defesa (Counter): cruza as garras para bloquear. Falha: fica Vulnerável.',
    },
    {
      id: 'shadow-stitch', name: 'Shadow Stitch', user: 'self',
      category: 'status', range: 'self', min: 9, target: 'self',
      text: 'Fecha feridas com escuridão. Cura 1d4. Crítico: 1d6.',
      onHit: [{ type: 'heal', dice: '1d4' }],
      onCrit: [{ type: 'heal', dice: '1d6' }],
    },
  ],
}