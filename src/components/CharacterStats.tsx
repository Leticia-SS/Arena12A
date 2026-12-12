import { Brain, Heart, Wind } from 'lucide-react'

type Props = {
  hp: number
  sanity: number
  speed: number
}

export function CharacterStats({ hp, sanity, speed }: Props) {
  return (
    <span
      className="character-stats"
      role="group"
      aria-label={`Vida ${hp}, sanidade ${sanity}, velocidade ${speed}`}
    >
      <span className="character-stat" aria-hidden="true">
        <Heart />
        {hp}
      </span>
      <span className="character-stat" aria-hidden="true">
        <Brain />
        {sanity}
      </span>
      <span className="character-stat" aria-hidden="true">
        <Wind />
        {speed}
      </span>
    </span>
  )
}
