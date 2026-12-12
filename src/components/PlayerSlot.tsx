import type { CSSProperties } from 'react'
import type { Character } from '../game/types'
import { CharacterStats } from './CharacterStats'
import { Portrait } from './Portrait'

type Props = {
  /** posição do jogador: 0 = J1, 1 = J2... */
  index: number
  /** personagem já confirmado (null = ainda não escolheu) */
  character: Character | null
  /** este jogador é quem está escolhendo agora */
  active: boolean
  onSwap: () => void
}

/** Mini resumo de um jogador: retrato com a tag dele e o personagem confirmado. */
export function PlayerSlot({ index, character, active, onSwap }: Props) {
  const color = { '--c': `var(--p${index + 1})` } as CSSProperties
  const idle = !character && !active

  return (
    <div className={`slot ${active ? 'on' : ''} ${idle ? 'idle' : ''}`} style={color}>
      <div className="slot-img">
        {character ? <Portrait src={character.portrait} name={character.name} /> : <div className="portrait-fallback">?</div>}
        <b className="slot-tag">J{index + 1}</b>
      </div>

      <div className="slot-info">
        {character ? (
          <>
            <strong>{character.name}</strong>
            <span className="slot-stats">
              <CharacterStats hp={character.hp} sanity={character.sanity} speed={character.speed} />
            </span>
            {!active && <button className="btn secondary" onClick={onSwap}>Trocar</button>}
          </>
        ) : (
          <strong>{active ? 'Escolhendo...' : 'Aguardando'}</strong>
        )}
      </div>
    </div>
  )
}