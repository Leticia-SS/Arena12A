import { rules } from './rules'
import type { Hex } from './types'

const toCube = ({ col, row }: Hex) => {
  const x = col
  const z = row - (col - (col & 1)) / 2
  return { x, y: -x - z, z }
}

export function distance(a: Hex, b: Hex): number {
  const p = toCube(a)
  const q = toCube(b)
  return Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y), Math.abs(p.z - q.z))
}

export const sameHex = (a: Hex, b: Hex) => a.col === b.col && a.row === b.row
export const hexKey = (h: Hex) => `${h.col},${h.row}`
export const inBoard = (h: Hex) =>
  h.col >= 0 && h.row >= 0 && h.col < rules.board.columns && h.row < rules.board.rows

export function neighbors({ col, row }: Hex): Hex[] {
  const shift = col & 1 ? 0 : -1
  return [
    { col, row: row - 1 },
    { col, row: row + 1 },
    { col: col - 1, row: row + shift },
    { col: col - 1, row: row + shift + 1 },
    { col: col + 1, row: row + shift },
    { col: col + 1, row: row + shift + 1 },
  ].filter(inBoard)
}

export function reachable(start: Hex, steps: number, occupied: Hex[]): { hex: Hex; steps: number }[] {
  const blocked = new Set(occupied.map(hexKey))
  const seen = new Set([hexKey(start)])
  const result: { hex: Hex; steps: number }[] = []
  let frontier = [start]
  for (let step = 1; step <= steps; step++) {
    const next: Hex[] = []
    for (const from of frontier) {
      for (const hex of neighbors(from)) {
        const key = hexKey(hex)
        if (seen.has(key) || blocked.has(key)) continue
        seen.add(key)
        next.push(hex)
        result.push({ hex, steps: step })
      }
    }
    frontier = next
  }
  return result
}