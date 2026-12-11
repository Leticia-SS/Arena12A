import type { Rng } from './types'

export const rollDie = (sides: number, rng: Rng) => Math.floor(rng() * sides) + 1

export function rollDice(expression: string, rng: Rng): number {
  const match = /^(\d+)d(\d+)$/.exec(expression)
  if (!match) throw new Error(`Dado inválido: ${expression}`)
  const [, count, sides] = match.map(Number)
  let total = 0
  for (let i = 0; i < count; i++) total += rollDie(sides, rng)
  return total
}