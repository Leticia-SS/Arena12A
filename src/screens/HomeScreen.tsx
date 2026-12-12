type Props = { onPlay: () => void; onInstructions: () => void }

export function HomeScreen({ onPlay, onInstructions }: Props) {
  return (
    <div className="center">
      <div className="card home">
        <h1>12A <span>ALL-STARS</span></h1>
        <p>Luta tática por turnos para 2 a 4 jogadores no mesmo computador.</p>
        <button className="btn" onClick={onPlay}>Jogar</button>
        <button className="btn secondary" onClick={onInstructions}>Instruções</button>
      </div>
    </div>
  )
}