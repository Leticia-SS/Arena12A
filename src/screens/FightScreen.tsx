import { useEffect, useState } from 'react'
import { ActionPanel } from '../components/ActionPanel'
import { BattleLog } from '../components/BattleLog'
import { Board } from '../components/Board'
import { DefensePopup } from '../components/DefensePopup'
import { PlayerCard } from '../components/PlayerCard'
import { RollPopup } from '../components/RollPopup'
import { TurnBar, TurnSplash } from '../components/TurnBar'
import {
  confirmRoll, createGame, currentPlayer, defend, endTurn, hasActionsLeft, moveTiles, moveUnit,
  RuleError, targetsFor, useMove as playMove,
} from '../game/engine'
import type { Game, MatchSetup, Move, Unit } from '../game/types'
import { ResultScreen } from './ResultScreen'

type Props = {
  setup: MatchSetup
  /** voltar para a escolha de personagens */
  onChange: () => void
  onHome: () => void
}

/** Tempo (ms) entre acabarem as ações e o turno passar sozinho. */
const AUTO_END_DELAY = 1500

export function FightScreen({ setup, onChange, onHome }: Props) {
  const [game, setGame] = useState<Game>(() => createGame(setup))
  const [moving, setMoving] = useState(false) // o botão Locomover está ligado?
  const [moveId, setMoveId] = useState<string | null>(null) // golpe escolhido, esperando o alvo
  const [pieceId, setPieceId] = useState<string | null>(null) // personagem ou Tamashi
  const [message, setMessage] = useState<string | null>(null)

  const inTurn = game.phase.name === 'turn'
  const player = currentPlayer(game)
  const pieces = game.units.filter((u) => u.owner === player.id)
  const actor = pieces.find((u) => u.id === pieceId) ?? pieces[0]
  const ending = inTurn && !hasActionsLeft(game)
  const targets = moveId && inTurn ? targetsFor(game, actor.id, moveId) : []

  function reset() {
    setMoving(false)
    setMoveId(null)
    setMessage(null)
  }

  function run(change: () => Game) {
    try {
      setGame(change())
      reset()
    } catch (error) {
      if (error instanceof RuleError) return setMessage(error.message)
      throw error
    }
  }

  useEffect(() => {
    if (game.phase.name !== 'turn' || hasActionsLeft(game)) return
    const timer = setTimeout(() => {
      setGame(endTurn(game))
      setPieceId(null)
      reset()
    }, AUTO_END_DELAY)
    return () => clearTimeout(timer)
  }, [game])

  function chooseMove(move: Move) {
    if (move.target === 'self') return run(() => playMove(game, actor.id, move.id, null, Math.random))
    setMoving(false)
    setMoveId(move.id)
  }

  const attack = (unit: Unit) => moveId && run(() => playMove(game, actor.id, moveId, unit.id, Math.random))

  if (game.phase.name === 'over') {
    return (
      <ResultScreen
        game={game}
        onRematch={() => { setGame(createGame(setup)); setPieceId(null); reset() }}
        onChange={onChange}
        onHome={onHome}
      />
    )
  }

  return (
    <div className="fight">
      <TurnSplash game={game} />
      <TurnBar game={game} onQuit={onChange} />

      <div className="players">
        {game.players.map((p) => <PlayerCard key={p.id} game={game} id={p.id} />)}
      </div>

      <div className="arena">
        <Board
          game={game}
          selectedUnit={moving || moveId ? actor.id : null}
          reachable={moving ? moveTiles(game, actor.id) : []}
          targets={targets.map((u) => u.id)}
          onTile={(hex) => run(() => moveUnit(game, actor.id, hex))}
          onUnit={attack}
        />
        <BattleLog entries={game.log} />
      </div>

      {inTurn && (
        <ActionPanel
          game={game}
          actor={actor}
          pieces={pieces}
          moving={moving}
          moveId={moveId}
          targets={targets}
          message={message}
          ending={ending}
          onPiece={(id) => { setPieceId(id); setMoveId(null); setMoving(false) }}
          onToggleMove={() => { setMoving(!moving); setMoveId(null) }}
          onMove={chooseMove}
          onTarget={attack}
          onEnd={() => run(() => endTurn(game))}
        />
      )}

      {game.phase.name === 'defense' && (
        <DefensePopup game={game} attack={game.phase.attack} onDefend={(choice) => run(() => defend(game, choice, Math.random))} />
      )}
      <RollPopup game={game} onRoll={(reroll) => run(() => confirmRoll(game, reroll, Math.random))} />
    </div>
  )
}