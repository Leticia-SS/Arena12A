import { rules } from '../rules'
import type { Game, Move, PlayerId } from '../types'
import { characterOf, playerById, userOf } from './queries'

/* ============================================================
 * VELOCIDADE
 * Quantos tiles cada um anda e quem joga primeiro.
 * ============================================================ */

export function effectiveSpeed(game: Game, id: PlayerId): number {
  const character = characterOf(game, id)
  const armor = playerById(game, id).armor
  const penalty = character.armorSlows ? Math.floor(armor / 2) : 0
  return Math.max(0, character.speed - penalty)
}

const tilesFor = (speed: number) => Math.floor(speed / rules.speedPerTile)

export const movementOf = (game: Game, id: PlayerId) => tilesFor(effectiveSpeed(game, id))

export function dashTiles(game: Game, id: PlayerId, move: Move): number {
  const speed = effectiveSpeed(game, id)
  if (move.range === 'shortDash') return tilesFor(speed * rules.shortDashFactor)
  if (move.range === 'longDash') return tilesFor(speed + rules.longDashSpeedBonus)
  if (move.range === 'dash') return tilesFor(speed)
  return 0
}

/**
 * Ordem da rodada, independente dos times: mais veloz primeiro;
 * no empate, quem tem menos vida; persistindo, a ordem J1, J2...
 */
export function turnOrder(game: Game): PlayerId[] {
  const hp = (id: PlayerId) => userOf(game, id)?.hp ?? 0
  return game.players
    .filter((p) => !p.defeated)
    .map((p) => p.id)
    .sort((a, b) => effectiveSpeed(game, b) - effectiveSpeed(game, a) || hp(a) - hp(b))
}