import { useState } from 'react'
import { CharacterScreen, type Picks } from './screens/CharacterScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InstructionsScreen } from './screens/InstructionsScreen'

type Screen = 'home' | 'instructions' | 'characters' | 'fight'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [picks, setPicks] = useState<Picks>([null, null]) // por enquanto, 2 jogadores

  function pick(player: number, characterId: string) {
    setPicks((current) => current.map((id, i) => (i === player ? characterId : id)))
  }

  return (
    <main>
      {screen === 'home' && (
        <HomeScreen onPlay={() => setScreen('characters')} onInstructions={() => setScreen('instructions')} />
      )}
      {screen === 'instructions' && <InstructionsScreen onBack={() => setScreen('home')} />}
      {screen === 'characters' && (
        <CharacterScreen picks={picks} onPick={pick} onFight={() => setScreen('fight')} onBack={() => setScreen('home')} />
      )}
      {screen === 'fight' && (
        <div className="center">
          <div className="card">
            <h2>Combate em construção</h2>
            <p>A luta entra no passo 3.</p>
            <button className="btn secondary" onClick={() => setScreen('characters')}>Voltar</button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App