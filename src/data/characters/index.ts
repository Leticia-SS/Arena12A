import type { Character } from '../../game/types'
import { kurusu } from './kurusu'
import { migueru } from './migueru'
import { kinoe } from './kinoe'

/* ============================================================
 * LISTA DE PERSONAGENS
 * Para adicionar um personagem novo:
 *  1. coloque o retrato em public/characters/
 *  2. crie um arquivo nesta pasta (copie kurusu.ts como modelo)
 *  3. importe e adicione na lista abaixo
 * ============================================================ */

export const characters: Character[] = [kurusu, migueru, kinoe]

export function getCharacter(id: string): Character {
  const found = characters.find((c) => c.id === id)
  if (!found) throw new Error(`Personagem desconhecido: ${id}`)
  return found
}