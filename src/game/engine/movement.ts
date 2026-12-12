import { reachable, sameHex } from '../hex'
import type { Game, Hex } from '../types'
import { fail } from './errors'
import { currentPlayer, unitById, unitName } from './queries'
import { movementOf } from './speed'

/* ============================================================
 * MOVIMENTO
 * ============================================================ */

export function moveTiles(game: Game, unitId: string): Hex[] {
  const unit = unitById(game, unitId)
  if (game.phase.name !== 'turn' || game.moved || unit.owner !== currentPlayer(game).id) return []
  const occupied = game.units.map((u) => u.pos)
  return reachable(unit.pos, movementOf(game, unit.owner), occupied).map((r) => r.hex)
}

export function moveUnit(game: Game, unitId: string, to: Hex): Game {
  const next = structuredClone(game)
  const unit = unitById(next, unitId)
  if (next.phase.name !== 'turn') fail('Resolva a rolagem em andamento primeiro.')
  if (unit.owner !== currentPlayer(next).id) fail('Não é o turno desse jogador.')
  if (next.moved) fail('Você já se moveu neste turno.')
  if (!moveTiles(next, unitId).some((h) => sameHex(h, to))) fail('Esse tile está fora do alcance.')

  unit.pos = { ...to }
  next.moved = true
  next.log.push(`${unitName(next, unit)} se moveu.`)
  return next
}