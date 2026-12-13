import { characterOf, currentPlayer, playerLabel } from '../game/engine'
import type { Game } from '../game/types'
import { playerColor } from './playerColor'

type Props = { game: Game; onQuit: () => void }

export function TurnBar({ game, onQuit }: Props) {
  const player = currentPlayer(game)

  return (
    <div className="turn-bar" style={playerColor(player.id)} role="status">
      <span>RODADA {game.round}</span>
      <strong>VEZ DE {playerLabel(player.id)} · {characterOf(game, player.id).name}</strong>
      <button className="link" onClick={onQuit}>Sair</button>
    </div>
  )
}

export function TurnSplash({ game }: { game: Game }) {
  const player = currentPlayer(game)

  return (
    <div className="splash" key={`${game.round}-${game.turnIndex}`} style={playerColor(player.id)} aria-hidden="true">
      <div>
        <small>RODADA {game.round}</small>
        {playerLabel(player.id)} · {characterOf(game, player.id).name}
      </div>
    </div>
  )
}