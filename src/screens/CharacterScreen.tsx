import { useState } from 'react'
import { CharacterCard } from '../components/CharacterCard'
import { CharacterPreview } from '../components/CharacterPreview'
import { PlayerSlot } from '../components/PlayerSlot'
import { TurnBanner } from '../components/TurnBanner'
import { characters, getCharacter } from '../data/characters'

/** Um personagem confirmado por jogador (null = ainda não escolheu). */
export type Picks = (string | null)[]

type Props = {
  picks: Picks
  onPick: (player: number, characterId: string) => void
  onFight: () => void
  onBack: () => void
}

export function CharacterScreen({ picks, onPick, onFight, onBack }: Props) {
  const [choosing, setChoosing] = useState<number | null>(() => {
    const first = picks.indexOf(null)
    return first === -1 ? null : first
  })
  const [selected, setSelected] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const visible = characters.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()))
  const universes = [...new Set(visible.map((c) => c.universe))]

  function confirm() {
    if (choosing === null || selected === null) return
    onPick(choosing, selected)
    const after = picks.map((id, i) => (i === choosing ? selected : id))
    const next = after.indexOf(null)
    setChoosing(next === -1 ? null : next)
    setSelected(null)
  }

  function swap(player: number) {
    setChoosing(player)
    setSelected(null)
  }

  return (
    <div className="page">
      <TurnBanner player={choosing} />

      <div className="slots">
        {picks.map((id, index) => (
          <PlayerSlot
            key={index}
            index={index}
            character={id ? getCharacter(id) : null}
            active={choosing === index}
            onSwap={() => swap(index)}
          />
        ))}
      </div>

      {choosing !== null && (
        <>
          <CharacterPreview
            player={choosing}
            character={selected ? getCharacter(selected) : null}
            onConfirm={confirm}
            onCancel={() => setSelected(null)}
          />

          <input
            type="search"
            placeholder="Buscar personagem"
            aria-label="Buscar personagem"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {universes.map((universe, i) => {
            const members = visible.filter((c) => c.universe === universe)
            return (
              <details key={universe} className="universe" open={i === 0}>
                <summary>
                  {universe} <small>{members.length}</small>
                </summary>
                <div className="roster">
                  {members.map((c) => (
                    <CharacterCard
                      key={c.id}
                      character={c}
                      pickedBy={picks.flatMap((id, player) => (id === c.id ? [player] : []))}
                      selected={selected === c.id}
                      onPick={() => setSelected(c.id)}
                    />
                  ))}
                </div>
              </details>
            )
          })}
          {visible.length === 0 && <p>Nenhum personagem encontrado.</p>}
        </>
      )}

      <footer className="row between">
        <button className="btn secondary" onClick={onBack}>Voltar</button>
        {choosing === null && <button className="btn" onClick={onFight}>Lutar</button>}
      </footer>
    </div>
  )
}