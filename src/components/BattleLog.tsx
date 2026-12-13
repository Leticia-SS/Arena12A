export function BattleLog({ entries }: { entries: string[] }) {
  return (
    <aside className="log">
      <h3>Histórico</h3>
      <ol aria-live="polite">
        {entries.map((entry, index) => <li key={index}>{entry}</li>).reverse()}
      </ol>
    </aside>
  )
}