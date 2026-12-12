import type { Game } from '../types'
import { fail } from './errors'
import { currentPlayer, unitName, userOf } from './queries'
import { turnOrder } from './speed'

/* ============================================================
 * FIM DO TURNO
 * ============================================================ */

export function passTurn(game: Game) {
  const ending = currentPlayer(game)
  for (const unit of game.units) {
    if (unit.owner === ending.id && unit.vulnerable > 0) unit.vulnerable -= 1
  }
  if (ending.tamashiCooldown > 0) ending.tamashiCooldown -= 1

  let next = game.turnIndex + 1
  while (next < game.order.length && currentPlayerAt(game, next).defeated) next += 1

  if (next < game.order.length) {
    game.turnIndex = next
  } else {
    game.round += 1
    game.order = turnOrder(game)
    game.turnIndex = 0
  }
  game.moved = false
  game.acted = false
  game.log.push(`Turno de ${unitName(game, userOf(game, currentPlayer(game).id)!)}.`)
}

const currentPlayerAt = (game: Game, index: number) =>
  game.players.find((p) => p.id === game.order[index])!

export function endTurn(game: Game): Game {
  const next = structuredClone(game)
  if (next.phase.name !== 'turn') fail('Resolva a ação em andamento primeiro.')
  passTurn(next)
  return next
}