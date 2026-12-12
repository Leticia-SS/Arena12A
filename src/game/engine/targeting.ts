import { distance, neighbors, reachable, sameHex } from '../hex'
import { rules } from '../rules'
import type { DashRange, Game, Hex, Move, Range, Unit } from '../types'
import { isAlly, moveOf, playerById, tamashiOf, unitById } from './queries'
import { dashTiles } from './speed'

/* ============================================================
 * ALVOS E ALCANCE
 * Quem um golpe pode atingir e se ele pode ser usado agora.
 * ============================================================ */

export const isDash = (range: Range): range is DashRange =>
  range === 'shortDash' || range === 'dash' || range === 'longDash'

export function freeNeighbors(game: Game, unit: Unit): Hex[] {
  return neighbors(unit.pos).filter((h) => !game.units.some((u) => sameHex(u.pos, h)))
}

export function dashDestination(game: Game, actor: Unit, move: Move, target: Unit): Hex | null {
  if (distance(actor.pos, target.pos) <= rules.dashReach) return actor.pos
  const occupied = game.units.map((u) => u.pos)
  const options = reachable(actor.pos, dashTiles(game, actor.owner, move), occupied)
    .filter((r) => distance(r.hex, target.pos) <= rules.dashReach)
    .sort((a, b) => a.steps - b.steps)
  return options[0]?.hex ?? null
}

function inRange(game: Game, actor: Unit, move: Move, target: Unit): boolean {
  const range = move.range
  if (range === 'self') return actor.id === target.id
  if (isDash(range)) return dashDestination(game, actor, move, target) !== null
  if (range === 'sight' || range === 'beam' || range === 'field') return true // por enquanto: o campo todo
  return distance(actor.pos, target.pos) <= rules.ranges[range]
}

function accepts(game: Game, move: Move, actor: Unit, unit: Unit): boolean {
  if (unit.id === actor.id) return false
  if (move.target === 'enemy') return !isAlly(game, actor, unit)
  if (move.target === 'ally') return isAlly(game, actor, unit)
  return move.target === 'any'
}

export function targetsFor(game: Game, actorId: string, moveId: string): Unit[] {
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  return game.units.filter((u) => accepts(game, move, actor, u) && inRange(game, actor, move, u))
}

export function blockReason(game: Game, actorId: string, moveId: string): string | null {
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  const player = playerById(game, actor.owner)

  if (game.acted) return 'Ação já usada neste turno'
  if (move.target === 'defense') return 'Golpe de defesa: aparece quando você é atacada'
  if (player.mana !== null && player.mana < 1) return 'Sem mana'
  if (move.maxArmor !== undefined && player.armor > move.maxArmor) {
    return `Só com ${move.maxArmor} Armor Tokens ou menos`
  }
  if (move.onHit?.some((e) => e.type === 'summon')) {
    if (tamashiOf(game, actor.owner)) return 'O Tamashi já está em campo'
    if (player.tamashiCooldown > 0) return `Tamashi volta em ${player.tamashiCooldown} turno(s)`
    if (freeNeighbors(game, actor).length === 0) return 'Não há tile livre ao lado'
  }
  if (move.target !== 'self' && targetsFor(game, actorId, moveId).length === 0) return 'Nenhum alvo no alcance'
  return null
}