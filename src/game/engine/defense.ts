import { rollDie } from '../dice'
import { distance } from '../hex'
import { rules } from '../rules'
import type { DefenseChoice, DefenseRollChoice, Game, Move, PendingAttack, Rng } from '../types'
import { applyEffects, spendMana, type Mitigation } from './effects'
import { fail } from './errors'
import { characterOf, dieOf, moveOf, playerById, tamashiOf, unitById, unitName } from './queries'
import { hitEffects, logRoll } from './rolls'

/* ============================================================
 * DEFESA
 * Depois que um ataque acerta, o alvo escolhe: desviar, usar um
 * golpe de defesa, deixar o Tamashi entrar na frente ou receber.
 * ============================================================ */

export function landAttack(game: Game, attack: PendingAttack, rng: Rng, mitigation: Mitigation = 'none') {
  const actor = unitById(game, attack.actorId)
  const move = moveOf(game, actor, attack.moveId)
  const target = unitById(game, attack.targetId)
  spendMana(game, actor)
  applyEffects(game, hitEffects(dieOf(game, actor), move, attack.roll), actor, target, rng, mitigation)
}

export function canProtect(game: Game, attack: PendingAttack): boolean {
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const tamashi = tamashiOf(game, target.owner)
  return (
    target.kind === 'user' && target.vulnerable === 0 && !!tamashi &&
    distance(tamashi.pos, target.pos) === 1 &&
    distance(tamashi.pos, actor.pos) < distance(target.pos, actor.pos)
  )
}

export function defenseMoves(game: Game, attack: PendingAttack): Move[] {
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const player = playerById(game, target.owner)
  if (target.vulnerable > 0 || (player.mana !== null && player.mana < 1)) return []
  const user = target.kind === 'user' ? 'self' : 'tamashi'
  const gap = distance(target.pos, actor.pos)
  return characterOf(game, target.owner).moves.filter(
    (m) => m.target === 'defense' && m.user === user &&
      (m.range === 'self' || (m.range in rules.ranges && gap <= rules.ranges[m.range as keyof typeof rules.ranges])),
  )
}

export function defend(game: Game, choice: DefenseChoice, rng: Rng): Game {
  const next = structuredClone(game)
  if (next.phase.name !== 'defense') fail('Não há ataque para defender.')
  const { attack } = next.phase
  const target = unitById(next, attack.targetId)

  if (choice.type === 'take' || choice.type === 'protect') {
    let final = attack
    if (choice.type === 'protect') {
      if (!canProtect(next, attack)) fail('O Tamashi não está na frente.')
      const tamashi = tamashiOf(next, target.owner)!
      next.log.push(`${unitName(next, tamashi)} entrou na frente.`)
      final = { ...attack, targetId: tamashi.id }
    }
    next.phase = { name: 'turn' }
    landAttack(next, final, rng)
    return next
  }

  if (choice.type === 'move' && !defenseMoves(next, attack).some((m) => m.id === choice.moveId)) {
    fail('Esse golpe de defesa não está disponível.')
  }
  const roll = rollDie(dieOf(next, target), rng)
  next.phase = { name: 'defenseRoll', attack, choice, roll }
  if (!target.focused) resolveDefenseRoll(next, rng) 
  return next
}

export function resolveDefenseRoll(game: Game, rng: Rng) {
  if (game.phase.name !== 'defenseRoll') return
  const { attack, choice, roll } = game.phase
  game.phase = { name: 'turn' }
  resolveDefense(game, choice, roll, attack, rng)
}

function resolveDefense(game: Game, choice: DefenseRollChoice, roll: number, attack: PendingAttack, rng: Rng) {
  const target = unitById(game, attack.targetId)
  const actor = unitById(game, attack.actorId)
  const attackMove = moveOf(game, actor, attack.moveId)

  if (choice.type === 'dodge') {
    const dodged = roll > attack.roll
    logRoll(game, target, `Desvio contra ${attack.roll}`, roll, dodged)
    if (dodged) applyEffects(game, attackMove.onMiss ?? [], actor, target, rng)
    else landAttack(game, attack, rng)
    return
  }

  const move = moveOf(game, target, choice.moveId)
  const success = roll >= move.min
  logRoll(game, target, move.name, roll, success)
  if (!success) return landAttack(game, attack, rng)

  spendMana(game, target)
  landAttack(game, attack, rng, move.defense)
  if (game.phase.name !== 'over' && game.units.includes(actor)) {
    applyEffects(game, hitEffects(dieOf(game, target), move, roll), target, actor, rng)
  }
}