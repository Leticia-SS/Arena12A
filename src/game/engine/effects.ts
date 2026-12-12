import { rollDice } from '../dice'
import { distance } from '../hex'
import type { Effect, Game, Rng, Unit } from '../types'
import {
  characterOf, currentPlayer, isAlly, livingTeams, playerById, playerLabel, unitName,
} from './queries'
import { freeNeighbors } from './targeting'
import { passTurn } from './turn'

/* ============================================================
 * EFEITOS
 * Aqui cada `type` das fichas (damage, heal, summon...) vira
 * uma mudança de verdade na partida. Um efeito novo nas fichas
 * = um `case` novo no switch de applyEffects.
 * ============================================================ */

export type Mitigation = 'none' | 'guard' | 'counter'

function setVulnerable(game: Game, unit: Unit) {
  unit.vulnerable = unit.owner === currentPlayer(game).id ? 2 : 1
  game.log.push(`${unitName(game, unit)} está Vulnerável.`)
}

function removeIfDown(game: Game, unit: Unit) {
  if (game.phase.name === 'over') return
  const player = playerById(game, unit.owner)

  if (unit.kind === 'tamashi' && unit.hp <= 0) {
    game.log.push(`${unitName(game, unit)} foi derrotado.`)
    player.tamashiCooldown = unit.maxHp + (unit.owner === currentPlayer(game).id ? 1 : 0)
    game.units = game.units.filter((u) => u.id !== unit.id)
    return
  }

  if (unit.kind === 'user' && (unit.hp <= 0 || player.sanity <= 0)) {
    game.log.push(`${unitName(game, unit)} caiu.`)
    player.defeated = true
    game.units = game.units.filter((u) => u.owner !== player.id) // o Tamashi sai junto

    const teams = livingTeams(game)
    if (teams.length === 1) {
      const winner = teams[0]
      const names = game.players.filter((p) => p.team === winner).map((p) => playerLabel(p.id))
      game.phase = { name: 'over', winner }
      game.log.push(`Vitória do time ${winner} (${names.join(', ')})!`)
    } else if (player.id === currentPlayer(game).id) {
      game.phase = { name: 'turn' }
      passTurn(game) 
    }
  }
}

export function dealDamage(game: Game, target: Unit, amount: number) {
  const player = playerById(game, target.owner)
  const absorbed = target.kind === 'user' ? Math.min(player.armor, amount) : 0
  player.armor -= absorbed
  target.hp = Math.max(0, target.hp - (amount - absorbed))
  const armorText = absorbed ? ` (${absorbed} na armadura)` : ''
  game.log.push(`${unitName(game, target)} sofreu ${amount} de dano${armorText}.`)
  removeIfDown(game, target)
}

export function spendMana(game: Game, unit: Unit) {
  const player = playerById(game, unit.owner)
  if (player.mana !== null) player.mana -= 1
}

const onField = (game: Game, unit: Unit) => game.units.some((u) => u.id === unit.id)

export function applyEffects(
  game: Game, effects: Effect[], source: Unit, target: Unit, rng: Rng, mitigation: Mitigation = 'none',
) {
  const reduce = (n: number) => (mitigation === 'counter' ? 0 : mitigation === 'guard' ? Math.floor(n / 2) : n)

  for (const effect of effects) {
    if (game.phase.name === 'over') return

    switch (effect.type) {
      case 'damage': {
        const amount = reduce(rollDice(effect.dice, rng))
        if (onField(game, target) && amount > 0) dealDamage(game, target, amount)
        break
      }
      case 'sanity': {
        const amount = reduce(rollDice(effect.dice, rng))
        if (target.kind === 'user' && onField(game, target) && amount > 0) {
          const player = playerById(game, target.owner)
          player.sanity = Math.max(0, player.sanity - amount)
          game.log.push(`${unitName(game, target)} perdeu ${amount} de sanidade.`)
          removeIfDown(game, target)
        }
        break
      }
      case 'heal': {
        const amount = Math.min(rollDice(effect.dice, rng), source.maxHp - source.hp)
        source.hp += amount
        game.log.push(`${unitName(game, source)} recuperou ${amount} de vida.`)
        break
      }
      case 'armor': {
        const amount = rollDice(effect.dice, rng)
        playerById(game, source.owner).armor += amount
        game.log.push(`${unitName(game, source)} recuperou ${amount} Armor Token(s).`)
        break
      }
      case 'vulnerable': {
        const who = effect.to === 'self' ? source : target
        if (onField(game, who)) setVulnerable(game, who)
        break
      }
      case 'focus':
        source.focused = true
        game.log.push(`${unitName(game, source)} está Focused.`)
        break
      case 'quick':
        game.acted = false
        game.log.push('Quick Action: há mais uma ação neste turno.')
        break
      case 'summon': {
        const enemies = game.units.filter((u) => !isAlly(game, u, source))
        const closest = (h: { col: number; row: number }) => Math.min(...enemies.map((e) => distance(h, e.pos)))
        const pos = freeNeighbors(game, source).sort((a, b) => closest(a) - closest(b))[0]
        const { hp } = characterOf(game, source.owner).tamashi!
        const tamashi: Unit = {
          id: `${source.owner}-tamashi`, owner: source.owner, kind: 'tamashi',
          hp, maxHp: hp, pos, vulnerable: 0, focused: false,
        }
        game.units.push(tamashi)
        game.log.push(`${unitName(game, tamashi)} entrou em campo.`)
        break
      }
    }
  }
}