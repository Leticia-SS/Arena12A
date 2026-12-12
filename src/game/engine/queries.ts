import { getCharacter } from '../../data/characters'
import { rules } from '../rules'
import type { Game, Move, Player, PlayerId, TeamId, Unit } from '../types'
import { fail } from './errors'

/* ============================================================
 * CONSULTAS
 * Funções que só LEEM a partida e respondem perguntas.
 * Nenhuma delas altera nada.
 * ============================================================ */

/* ---------- jogadores ---------- */

export function playerById(game: Game, id: PlayerId): Player {
  return game.players.find((p) => p.id === id) ?? fail(`Jogador desconhecido: ${id}`)
}

export const currentPlayer = (game: Game): Player => playerById(game, game.order[game.turnIndex])

export const characterOf = (game: Game, id: PlayerId) => getCharacter(playerById(game, id).characterId)

export const playerLabel = (id: PlayerId) => `J${id.slice(1)}`

export const teamOf = (game: Game, unit: Unit): TeamId => playerById(game, unit.owner).team

export const isAlly = (game: Game, a: Unit, b: Unit) => teamOf(game, a) === teamOf(game, b)

export function livingTeams(game: Game): TeamId[] {
  return [...new Set(game.players.filter((p) => !p.defeated).map((p) => p.team))]
}

/* ---------- peças no tabuleiro ---------- */

export function unitById(game: Game, id: string): Unit {
  return game.units.find((u) => u.id === id) ?? fail('Essa peça não está no campo.')
}

export const userOf = (game: Game, id: PlayerId) =>
  game.units.find((u) => u.owner === id && u.kind === 'user')

export const tamashiOf = (game: Game, id: PlayerId) =>
  game.units.find((u) => u.owner === id && u.kind === 'tamashi')

export function unitName(game: Game, unit: Unit): string {
  const character = characterOf(game, unit.owner)
  const name = unit.kind === 'user' ? character.name : character.tamashi!.name
  return `${name} (${playerLabel(unit.owner)})`
}

export const isPinch = (unit: Unit) => unit.hp <= unit.maxHp * rules.pinchRatio

/* ---------- golpes e dados ---------- */

export function moveOf(game: Game, unit: Unit, moveId: string): Move {
  const user = unit.kind === 'user' ? 'self' : 'tamashi'
  return (
    characterOf(game, unit.owner).moves.find((m) => m.id === moveId && m.user === user) ??
    fail('Essa peça não conhece esse golpe.')
  )
}

export const dieOf = (game: Game, unit: Unit) => characterOf(game, unit.owner).die

export const isCrit = (die: number, roll: number) => roll >= rules.critFrom[die]