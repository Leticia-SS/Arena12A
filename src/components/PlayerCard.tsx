import { characterOf, currentPlayer, effectiveSpeed, isPinch, movementOf, playerLabel, tamashiOf, userOf } from '../game/engine'
import type { Game, PlayerId } from '../game/types'
import { Portrait } from './Portrait'
import { playerColor } from './playerColor'
import { Brain, Heart, Shield, Wind } from 'lucide-react'

export function PlayerCard({ game, id }: { game: Game; id: PlayerId }) {
  const character = characterOf(game, id)
  const player = game.players.find((p) => p.id === id)!
  const unit = userOf(game, id)
  const tamashi = tamashiOf(game, id)
  const teamLabel = player.team.startsWith('solo-') ? '' : `Time ${player.team}` // no mata-mata não há time para mostrar
  const active = game.phase.name !== 'over' && currentPlayer(game).id === id

  return (
    <section className={`player-card ${active ? 'active' : ''} ${player.defeated ? 'down' : ''}`} style={playerColor(id)}>
      <div className="player-card-img">
        <Portrait src={character.portrait} name={character.name} />
        <b className="slot-tag">{playerLabel(id)}</b>
      </div>

      <div className="player-card-info">
        <h2>
          {character.name}
          <small>{player.defeated ? 'CAIU' : active ? 'SUA VEZ' : teamLabel}</small>
        </h2>

        <ul className="stats">
          <li title="Vida"><Heart /> <b>{unit?.hp ?? 0}</b>/{unit?.maxHp ?? character.hp}</li>
          <li title="Sanidade"><Brain /> <b>{player.sanity}</b>/{character.sanity}</li>
          <li title="Velocidade e tiles por movimento"><Wind /> <b>{effectiveSpeed(game, id)}</b> ({movementOf(game, id)} tiles)</li>
          {character.armor > 0 && <li title="Armor Tokens"><Shield /> <b>{player.armor}</b></li>}
          {player.mana !== null && <li title="Mana">🔷 <b>{player.mana}</b></li>}
          {character.tamashi && (
            <li title="Tamashi">
              🪬 {tamashi ? <><b>{tamashi.hp}</b>/{tamashi.maxHp}</> : player.tamashiCooldown > 0 ? `volta em ${player.tamashiCooldown}` : 'não invocado'}
            </li>
          )}
        </ul>

        <div className="badges">
          {unit && unit.vulnerable > 0 && <span>Vulnerável</span>}
          {unit?.focused && <span>Focused</span>}
          {unit && isPinch(unit) && <span>Pinch</span>}
          {tamashi && tamashi.vulnerable > 0 && <span>{character.tamashi!.name} vulnerável</span>}
          {tamashi?.focused && <span>{character.tamashi!.name} focused</span>}
        </div>
      </div>
    </section>
  )
}