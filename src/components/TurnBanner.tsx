import type { CSSProperties } from 'react'

type Props = {
  player: number | null
}

export function TurnBanner({ player }: Props) {
  if (player === null) {
    return <div className="banner">Tudo pronto! Confira os lutadores e comece.</div>
  }

  const color = { '--c': `var(--p${player + 1})` } as CSSProperties
  return (
    <div className="banner" style={color} role="status">
      JOGADOR {player + 1} · escolha seu personagem
    </div>
  )
}