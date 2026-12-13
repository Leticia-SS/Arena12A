import { playerLabel, unitById, unitName } from '../game/engine'
import type { Game } from '../game/types'
import { Popup } from './Popup'

type Props = {
  game: Game
  onRoll: (reroll: boolean) => void
}

export function RollPopup({ game, onRoll }: Props) {
  const phase = game.phase
  if (phase.name !== 'attackRoll' && phase.name !== 'selfRoll' && phase.name !== 'defenseRoll') return null

  const rollerId =
    phase.name === 'selfRoll' ? phase.actorId : phase.name === 'attackRoll' ? phase.attack.actorId : phase.attack.targetId
  const roller = unitById(game, rollerId)
  const roll = phase.name === 'attackRoll' ? phase.attack.roll : phase.roll

  return (
    <Popup player={roller.owner} title="FOCUSED">
      <p>
        <b>{playerLabel(roller.owner)}</b>, {unitName(game, roller)} tirou <span className="die">{roll}</span>.
        Você está Focused: pode manter o resultado ou rolar de novo uma vez.
      </p>
      <button className="btn block" onClick={() => onRoll(false)}>Manter {roll}</button>
      <button className="btn secondary block" onClick={() => onRoll(true)}>Gastar Focused e rolar de novo</button>
    </Popup>
  )
}