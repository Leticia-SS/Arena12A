import { blockReason, characterOf, playerLabel, unitName } from '../game/engine'
import { rules } from '../game/rules'
import type { Game, Move, Range, Unit } from '../game/types'
import { playerColor } from './playerColor'

const rangeNames: Record<Range, string> = {
  contact: 'Contact', close: 'Close', mid: 'Mid', long: 'Long', self: 'Self',
  shortDash: 'Short Dash', dash: 'Dash', longDash: 'Long Dash',
  sight: 'Sight', beam: 'Beam', field: 'Field',
}
const rangeLabel = (range: Range) => {
  const tiles = (rules.ranges as Record<string, number>)[range]
  return tiles ? `${rangeNames[range]} · ${tiles}` : rangeNames[range]
}
const categoryNames = { physical: 'Físico', special: 'Especial', status: 'Status' }

type Props = {
  game: Game
  actor: Unit
  pieces: Unit[]
  moving: boolean
  moveId: string | null
  targets: Unit[]
  message: string | null
  ending: boolean
  onPiece: (id: string) => void
  onToggleMove: () => void
  onMove: (move: Move) => void
  onTarget: (unit: Unit) => void
  onEnd: () => void
}

export function ActionPanel(props: Props) {
  const { game, actor, pieces } = props
  const owner = actor.owner
  const moves = characterOf(game, owner).moves.filter((m) => m.user === (actor.kind === 'user' ? 'self' : 'tamashi'))

  return (
    <div className="panel" style={playerColor(owner)}>
      <div className="row between">
        <div className="row">
          <button className={`btn ${props.moving ? '' : 'secondary'}`} disabled={game.moved} onClick={props.onToggleMove}>
            {game.moved ? 'Movimento feito' : props.moving ? 'Cancelar movimento' : 'Locomover'}
          </button>
          {pieces.length > 1 && (
            <span className="pieces">
              Quem age:
              {pieces.map((u) => (
                <button key={u.id} className={`piece ${u.id === actor.id ? 'on' : ''}`} aria-pressed={u.id === actor.id} onClick={() => props.onPiece(u.id)}>
                  {unitName(game, u)}
                </button>
              ))}
            </span>
          )}
        </div>
        <button className="btn secondary" onClick={props.onEnd}>Encerrar turno</button>
      </div>

      {props.message && <p className="notice">{props.message}</p>}
      {props.ending && <p className="notice soft">{playerLabel(owner)} não tem mais ações: encerrando o turno...</p>}
      {props.moving && <p>Clique em um tile amarelo para andar.</p>}

      <div className="moves">
        {moves.map((m) => {
          const reason = blockReason(game, actor.id, m.id)
          return (
            <button key={m.id} className={`move ${m.category} ${props.moveId === m.id ? 'on' : ''}`} disabled={!!reason} onClick={() => props.onMove(m)}>
              <span className="min">{m.min}</span>
              <strong>{m.name}</strong>
              <small>{categoryNames[m.category]} · {rangeLabel(m.range)}</small>
              <span>{m.text}</span>
              {reason && <em>{reason}</em>}
            </button>
          )
        })}
      </div>

      {props.moveId && props.targets.length > 0 && (
        <div className="row">
          <span>Alvo:</span>
          {props.targets.map((u) => <button key={u.id} className="btn" onClick={() => props.onTarget(u)}>Atacar {unitName(game, u)}</button>)}
        </div>
      )}
    </div>
  )
}