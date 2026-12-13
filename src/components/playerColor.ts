import type { CSSProperties } from 'react'
import type { PlayerId } from '../game/types'

export const playerColor = (id: PlayerId) => ({ '--c': `var(--${id})` }) as CSSProperties