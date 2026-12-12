import { useState } from 'react'
import { buildSetup, type Mode } from './game/modes'
import { CharacterScreen, type Picks } from './screens/CharacterScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InstructionsScreen } from './screens/InstructionsScreen'
import { ModeScreen } from './screens/ModeScreen'

type Screen = 'home' | 'instructions' | 'mode' | 'characters' | 'fight'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [players, setPlayers] = useState(2)
  const [mode, setMode] = useState<Mode>('ffa')
  const [picks, setPicks] = useState<Picks>([null, null])

  function chooseMode(count: number, chosen: Mode) {
    setPlayers(count)
    setMode(chosen)
    if (count !== picks.length) setPicks(Array(count).fill(null))
    setScreen('characters')
  }

  function pick(player: number, characterId: string) {
    setPicks((current) => current.map((id, i) => (i === player ? characterId : id)))
  }

  return (
    <main>
      {screen === 'home' && (
        <HomeScreen onPlay={() => setScreen('mode')} onInstructions={() => setScreen('instructions')} />
      )}
      {screen === 'instructions' && <InstructionsScreen onBack={() => setScreen('home')} />}
      {screen === 'mode' && (
        <ModeScreen players={players} mode={mode} onConfirm={chooseMode} onBack={() => setScreen('home')} />
      )}
      {screen === 'characters' && (
        <CharacterScreen
          picks={picks}
          mode={mode}
          onPick={pick}
          onFight={() => setScreen('fight')}
          onBack={() => setScreen('mode')}
        />
      )}
      {screen === 'fight' && (
        <div className="center">
          <div className="card">
            <h2>Combate em construção</h2>
            <p>A luta entra no passo 3. A partida já está montada:</p>
            <ul>
              {buildSetup(picks as string[], mode).map((p, i) => (
                <li key={i}>J{i + 1}: {p.characterId} ({p.team})</li>
              ))}
            </ul>
            <button className="btn secondary" onClick={() => setScreen('characters')}>Voltar</button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App