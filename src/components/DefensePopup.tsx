import { canProtect, characterOf, defenseMoves, moveOf, playerLabel, unitById, unitName } from '../game/engine'
import type { DefenseChoice, Game, PendingAttack } from '../game/types'
import { Popup } from './Popup'

type Props = {
  game: Game
  attack: PendingAttack
  onDefend: (choice: DefenseChoice) => void
}

export function DefensePopup({ game, attack, onDefend }: Props) {
  const attacker = unitById(game, attack.actorId)
  const target = unitById(game, attack.targetId)
  const move = moveOf(game, attacker, attack.moveId)
  const options = defenseMoves(game, attack)

  return (
    <Popup player={target.owner} title="DEFESA">
      <p>
        <b>{playerLabel(target.owner)}</b>, {unitName(game, target)} foi atacado por {unitName(game, attacker)} com{' '}
        <b>{move.name}</b> (tirou <span className="die">{attack.roll}</span>).
      </p>
      <p className="muted">{move.text}</p>

      <button className="btn block" onClick={() => onDefend({ type: 'dodge' })}>
        Desviar <small>tire mais que {attack.roll}</small>
      </button>
      {options.map((m) => (
        <button key={m.id} className="btn block" onClick={() => onDefend({ type: 'move', moveId: m.id })}>
          {m.name} <small>tire {m.min} ou mais · {m.text}</small>
        </button>
      ))}
      {canProtect(game, attack) && (
        <button className="btn block" onClick={() => onDefend({ type: 'protect' })}>
          {characterOf(game, target.owner).tamashi!.name} entra na frente
        </button>
      )}
      <button className="btn secondary block" onClick={() => onDefend({ type: 'take' })}>Receber o golpe</button>

      {target.vulnerable > 0 && <p className="warn">Vulnerável: só é possível desviar ou receber.</p>}
    </Popup>
  )
}