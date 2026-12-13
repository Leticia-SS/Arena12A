import type { CSSProperties } from 'react'
import { Portrait } from '../components/Portrait'
import { characterOf } from '../game/engine'
import type { Game } from '../game/types'

type Props = {
  game: Game
  onRematch: () => void
  onChange: () => void
  onHome: () => void
}

export function ResultScreen({ game, onRematch, onChange, onHome }: Props) {
  if (game.phase.name !== 'over') return null
  const winnerTeam = game.phase.winner
  const winners = game.players.filter((p) => p.team === winnerTeam)

  return (
    <div className="center">
      <div className="card result">
        <small>FIM DE COMBATE · RODADA {game.round}</small>
        <div className="winners">
          {winners.map((p) => {
            const character = characterOf(game, p.id)
            return (
              <div key={p.id} className="winner" style={{ '--c': `var(--${p.id})` } as CSSProperties}>
                <Portrait src={character.portrait} name={character.name} />
                <b>{character.name}</b>
                <small>Jogador {p.id.slice(1)}</small>
              </div>
            )
          })}
        </div>
        <h1>{winners.length > 1 ? 'Time vencedor' : `${characterOf(game, winners[0].id).name} venceu`}</h1>
        <p className="last">{game.log.slice(-3).join(' ')}</p>
        <button className="btn" onClick={onRematch}>Revanche</button>
        <button className="btn secondary" onClick={onChange}>Trocar personagens</button>
        <button className="link dark" onClick={onHome}>Voltar ao início</button>
      </div>
    </div>
  )
}