import { useState } from 'react'
import { rules } from '../game/rules'
import { matchLabel, type Mode } from '../game/modes'

type Props = {
  players: number
  mode: Mode
  onConfirm: (players: number, mode: Mode) => void
  onBack: () => void
}

const counts = Array.from({ length: rules.maxPlayers - rules.minPlayers + 1 }, (_, i) => rules.minPlayers + i)

export function ModeScreen({ players: initialPlayers, mode: initialMode, onConfirm, onBack }: Props) {
  const [players, setPlayers] = useState(initialPlayers)
  const [mode, setMode] = useState<Mode>(initialMode)

  const teamsAllowed = players === 4

  function choosePlayers(count: number) {
    setPlayers(count)
    if (count !== 4) setMode('ffa') // times só existem com 4 jogadores
  }

  return (
    <div className="page narrow">
      <h1>Nova partida</h1>

      <h2>Quantos jogadores?</h2>
      <div className="choices">
        {counts.map((count) => (
          <button key={count} className="choice" aria-pressed={players === count} onClick={() => choosePlayers(count)}>
            {count} jogadores
          </button>
        ))}
      </div>

      <h2>Modo</h2>
      <div className="choices">
        <button className="choice" aria-pressed={mode === 'ffa'} onClick={() => setMode('ffa')}>
          Mata-mata
          <small>Cada um por si. Vence o último de pé.</small>
        </button>
        <button className="choice" aria-pressed={mode === 'teams'} disabled={!teamsAllowed} onClick={() => setMode('teams')}>
          Times
          <small>{teamsAllowed ? 'J1 e J2 contra J3 e J4.' : 'Precisa de 4 jogadores.'}</small>
        </button>
      </div>

      <p className="mode-summary">Formato: <strong>{matchLabel(players, mode)}</strong></p>

      <footer className="row between">
        <button className="btn secondary" onClick={onBack}>Voltar</button>
        <button className="btn" onClick={() => onConfirm(players, mode)}>Escolher personagens</button>
      </footer>
    </div>
  )
}