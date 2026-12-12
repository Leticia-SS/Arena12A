import type { CSSProperties } from 'react'
import type { Character } from '../game/types'
import { Portrait } from './Portrait'

type Props = {
  character: Character
  pickedBy: number[]
  selected: boolean
  onPick: () => void
}

export function CharacterCard({ character, pickedBy, selected, onPick }: Props) {
  return (
    <button className={`pick ${selected ? 'selected' : ''}`} onClick={onPick}>
      <Portrait src={character.portrait} name={character.name} />
      <span>{character.name}</span>
      <i className="tags">
        {pickedBy.map((player) => (
          <b key={player} style={{ '--c': `var(--p${player + 1})` } as CSSProperties}>J{player + 1}</b>
        ))}
      </i>
    </button>
  )
}