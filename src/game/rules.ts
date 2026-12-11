import type { DistanceRange, Hex } from './types'

/* ============================================================
 * REGRAS GERAIS
 * Números que valem para todos os personagens. Para ajustar o
 * balanceamento, mude aqui: o resto do código só lê.
 * ============================================================ */

export const rules = {
  board: {
    columns: 25,
    rows: 12,
    spawns: {
      2: [{ col: 6, row: 5 }, { col: 18, row: 5 }],
      3: [{ col: 6, row: 3 }, { col: 18, row: 3 }, { col: 12, row: 9 }],
      4: [{ col: 6, row: 3 }, { col: 6, row: 8 }, { col: 18, row: 3 }, { col: 18, row: 8 }],
    } as Record<number, Hex[]>,
  },

  minPlayers: 2,
  maxPlayers: 4,

  speedPerTile: 3,

  critFrom: { 20: 15, 30: 25 } as Record<number, number>,

  ranges: { contact: 1, close: 2, mid: 4, long: 5 } satisfies Record<DistanceRange, number>,

  longDashSpeedBonus: 3,
  shortDashFactor: 0.5,
  dashReach: 1,

  pinchRatio: 0.3,
}