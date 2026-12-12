import type { MatchSetup, TeamId } from './types'

/**
 * Modos de partida:
 *  - ffa   = mata-mata: cada jogador é um time sozinho
 *  - teams = times: 2 contra 2 (precisa de 4 jogadores)
 */
export type Mode = 'ffa' | 'teams'

export function teamFor(mode: Mode, index: number): TeamId {
  if (mode === 'teams') return index < 2 ? 'A' : 'B'
  return `solo-${index + 1}`
}

export function matchLabel(players: number, mode: Mode): string {
  if (mode === 'teams') return '2v2'
  return Array(players).fill('1').join('v')
}

export function buildSetup(picks: string[], mode: Mode): MatchSetup {
  return picks.map((characterId, index) => ({ characterId, team: teamFor(mode, index) }))
}