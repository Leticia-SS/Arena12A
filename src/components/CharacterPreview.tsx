import type { CSSProperties } from 'react'
import type { Character } from '../game/types'
import { CharacterStats } from './CharacterStats'
import { Portrait } from './Portrait'

type Props = {
  /** jogador que está escolhendo (0 = J1...) */
  player: number
  /** personagem clicado, ainda sem confirmar */
  character: Character | null
  onConfirm: () => void
  onCancel: () => void
}

/** Prévia do personagem clicado: só vale depois de apertar Confirmar. */
export function CharacterPreview({ player, character, onConfirm, onCancel }: Props) {
  const color = { '--c': `var(--p${player + 1})` } as CSSProperties

  // ninguém clicado ainda: só avisa de quem é a vez
  if (!character) {
    return (
      <div className="preview waiting" style={color} role="status">
        JOGADOR {player + 1} escolhendo...
      </div>
    )
  }

  return (
    <div className="preview" style={color}>
      <div className="preview-img">
        <Portrait src={character.portrait} name={character.name} />
      </div>
      <div className="preview-info">
        <h2>{character.name}</h2>
        <span className="slot-stats">{character.title}</span>
        <div className="chips">
          {character.types.map((type) => <span key={type} className="chip">{type}</span>)}
        </div>
        <CharacterStats hp={character.hp} sanity={character.sanity} speed={character.speed} />
        {character.passive && <span className="slot-stats">{character.passive}</span>}
      </div>
      <div className="preview-actions">
        <button className="btn confirm" onClick={onConfirm}>Confirmar</button>
        <button className="btn secondary" onClick={onCancel}>Escolher outro</button>
      </div>
    </div>
  )
}