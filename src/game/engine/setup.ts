import { getCharacter } from '../../data/characters'
import { rules } from '../rules'
import type { Game, MatchSetup, Player, Unit } from '../types'
import { fail } from './errors'
import { currentPlayer, unitName, userOf } from './queries'
import { turnOrder } from './speed'

/* ============================================================
 * COMEÇO DA PARTIDA
 * Transforma "quem vai jogar" numa partida pronta.
 * ============================================================ */

export function createGame(setup: MatchSetup): Game {
  if (setup.length < rules.minPlayers || setup.length > rules.maxPlayers) {
    fail(`A partida precisa de ${rules.minPlayers} a ${rules.maxPlayers} jogadores.`)
  }
  if (new Set(setup.map((s) => s.team)).size < 2) fail('A partida precisa de pelo menos dois times.')

  const spawns = rules.board.spawns[setup.length]

  const players: Player[] = setup.map(({ characterId, team }, index) => {
    const character = getCharacter(characterId)
    return {
      id: `p${index + 1}`,
      team,
      characterId,
      sanity: character.sanity,
      armor: character.armor,
      mana: character.mana ?? null,
      tamashiCooldown: 0,
      defeated: false,
    }
  })

  const units: Unit[] = players.map((player, index) => {
    const { hp } = getCharacter(player.characterId)
    return {
      id: player.id,
      owner: player.id,
      kind: 'user',
      hp,
      maxHp: hp,
      pos: { ...spawns[index] },
      vulnerable: 0,
      focused: false,
    }
  })

  const game: Game = {
    players, units,
    round: 1, order: [], turnIndex: 0, moved: false, acted: false,
    phase: { name: 'turn' }, log: [],
  }
  game.order = turnOrder(game)
  game.log.push(`Começa a luta. ${unitName(game, userOf(game, currentPlayer(game).id)!)} age primeiro.`)
  return game
}