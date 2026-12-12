import type { Game, Move, Unit } from '../types'
import { dieOf, isCrit, unitName } from './queries'

/* ============================================================
 * ROLAGENS
 * ============================================================ */

export const hitEffects = (die: number, move: Move, roll: number) =>
  (isCrit(die, roll) && move.onCrit) || move.onHit || []

export function logRoll(game: Game, unit: Unit, label: string, roll: number, success: boolean) {
  const result = !success ? 'falhou' : isCrit(dieOf(game, unit), roll) ? 'CRÍTICO' : 'sucesso'
  game.log.push(`${unitName(game, unit)} · ${label}: tirou ${roll} (${result}).`)
}