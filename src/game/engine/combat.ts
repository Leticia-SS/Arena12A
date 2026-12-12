import { rollDie } from '../dice'
import type { Game, Rng } from '../types'
import { resolveDefenseRoll } from './defense'
import { applyEffects, spendMana } from './effects'
import { fail } from './errors'
import { currentPlayer, dieOf, moveOf, unitById, unitName } from './queries'
import { hitEffects, logRoll } from './rolls'
import { blockReason, dashDestination, isDash, targetsFor } from './targeting'

/* ============================================================
 * ATACAR
 * O caminho de um golpe:
 *   useMove → rolagem → (acertou) → fase de defesa do alvo
 *                     → (errou)   → efeitos de onMiss
 * Golpes "self" não têm defesa: rolou, aplicou.
 * ============================================================ */

export function useMove(game: Game, actorId: string, moveId: string, targetId: string | null, rng: Rng): Game {
  const next = structuredClone(game)
  const actor = unitById(next, actorId)
  if (next.phase.name !== 'turn') fail('Resolva a rolagem em andamento primeiro.')
  if (actor.owner !== currentPlayer(next).id) fail('Não é o turno desse jogador.')
  const reason = blockReason(next, actorId, moveId)
  if (reason) fail(reason)

  const move = moveOf(next, actor, moveId)
  next.acted = true
  const roll = rollDie(dieOf(next, actor), rng)

  if (move.target === 'self') {
    next.phase = { name: 'selfRoll', actorId, moveId, roll }
    if (!actor.focused) resolveSelf(next, rng) 
    return next
  }

  const target = targetsFor(next, actorId, moveId).find((u) => u.id === targetId) ?? fail('Alvo inválido.')
  if (isDash(move.range)) actor.pos = { ...dashDestination(next, actor, move, target)! }
  next.phase = { name: 'attackRoll', attack: { actorId, moveId, targetId: target.id, roll } }
  if (!actor.focused) resolveAttackRoll(next, rng)
  return next
}

function resolveSelf(game: Game, rng: Rng) {
  if (game.phase.name !== 'selfRoll') return
  const { actorId, moveId, roll } = game.phase
  const actor = unitById(game, actorId)
  const move = moveOf(game, actor, moveId)
  const success = roll >= move.min
  logRoll(game, actor, move.name, roll, success)
  game.phase = { name: 'turn' }
  if (success) {
    spendMana(game, actor)
    applyEffects(game, hitEffects(dieOf(game, actor), move, roll), actor, actor, rng)
  } else {
    applyEffects(game, move.onMiss ?? [], actor, actor, rng)
  }
}

function resolveAttackRoll(game: Game, rng: Rng) {
  if (game.phase.name !== 'attackRoll') return
  const { attack } = game.phase
  const actor = unitById(game, attack.actorId)
  const move = moveOf(game, actor, attack.moveId)
  const success = attack.roll >= move.min
  logRoll(game, actor, move.name, attack.roll, success)
  if (success) {
    game.phase = { name: 'defense', attack }
  } else {
    game.phase = { name: 'turn' }
    applyEffects(game, move.onMiss ?? [], actor, unitById(game, attack.targetId), rng)
  }
}

export function confirmRoll(game: Game, reroll: boolean, rng: Rng): Game {
  const next = structuredClone(game)
  const phase = next.phase
  if (phase.name !== 'attackRoll' && phase.name !== 'selfRoll' && phase.name !== 'defenseRoll') {
    fail('Não há rolagem para confirmar.')
  }
  const rollerId =
    phase.name === 'selfRoll' ? phase.actorId : phase.name === 'attackRoll' ? phase.attack.actorId : phase.attack.targetId
  const roller = unitById(next, rollerId)

  if (reroll) {
    if (!roller.focused) fail('Só quem está Focused pode rolar de novo.')
    roller.focused = false
    const roll = rollDie(dieOf(next, roller), rng)
    next.log.push(`${unitName(next, roller)} gastou Focused para rolar de novo.`)
    if (phase.name === 'attackRoll') phase.attack.roll = roll
    else phase.roll = roll
  }

  resolveSelf(next, rng)
  resolveAttackRoll(next, rng)
  resolveDefenseRoll(next, rng)
  return next
}