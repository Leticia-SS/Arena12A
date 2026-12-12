import { useState } from 'react'

type Props = { src: string; name: string }

export function Portrait({ src, name }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) return <div className="portrait-fallback">{name.charAt(0)}</div>
  return <img className="portrait-img" src={src} alt="" onError={() => setFailed(true)} />
}