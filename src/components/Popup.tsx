import type { ReactNode } from 'react'
import type { PlayerId } from '../game/types'
import { playerColor } from './playerColor'

type Props = {
  player: PlayerId
  title: string
  children: ReactNode
}

export function Popup({ player, title, children }: Props) {
  return (
    <div className="popup-bg">
      <div className="popup" style={playerColor(player)} role="dialog" aria-modal="true" aria-label={title}>
        <header>{title}</header>
        <div className="popup-body">{children}</div>
      </div>
    </div>
  )
}