/* ============================================================
 * PORTA DE ENTRADA DO MOTOR
 * As telas importam daqui: import { createGame } from '../game/engine'
 * Assim elas não precisam saber em qual arquivo cada função mora.
 * ============================================================ */

export { RuleError } from './errors'
export { createGame } from './setup'
export { moveTiles, moveUnit } from './movement'
export { useMove, confirmRoll } from './combat'
export { defend, canProtect, defenseMoves } from './defense'
export { endTurn, hasActionsLeft } from './turn'
export { targetsFor, blockReason } from './targeting'
export { effectiveSpeed, movementOf } from './speed'
export {
  currentPlayer, characterOf, playerById, playerLabel, unitById, unitName,
  userOf, tamashiOf, isPinch, isAlly, moveOf,
} from './queries'