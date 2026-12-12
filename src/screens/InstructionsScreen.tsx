import { rules } from '../game/rules'

export function InstructionsScreen({ onBack }: { onBack: () => void }) {
  const { ranges } = rules

  return (
    <div className="page narrow">
      <h1>Como jogar</h1>

      <h2>Turno</h2>
      <ul>
        <li>O mais veloz começa. No empate, começa quem tem menos vida.</li>
        <li>A ordem segue a velocidade, mesmo entre aliados e inimigos.</li>
        <li>No seu turno você pode mover uma vez e usar um golpe uma vez, na ordem que quiser.</li>
        <li>Cada movimento anda a velocidade dividida por {rules.speedPerTile}, sem as casas decimais.</li>
      </ul>

      <h2>Golpes</h2>
      <ul>
        <li>Role o dado: o golpe funciona se tirar pelo menos o número do golpe.</li>
        <li>No d20, {rules.critFrom[20]} ou mais é crítico.</li>
        <li>Alcances em tiles: Contact {ranges.contact}, Close {ranges.close}, Mid {ranges.mid}, Long {ranges.long}.</li>
        <li>Golpes com Dash levam você até o lado do alvo.</li>
        <li>Quick Action dá mais uma ação no turno.</li>
      </ul>

      <h2>Times</h2>
      <ul>
        <li>Golpes contra inimigos só atingem inimigos; golpes de aliados só atingem aliados.</li>
        <li>Golpes que acertam todos podem ferir os próprios aliados (fogo amigo).</li>
        <li>Vence o último time com alguém em pé.</li>
      </ul>

      <h2>Defesa</h2>
      <ul>
        <li>Desvio: tire mais que o dado do atacante.</li>
        <li>Counter ignora o dano e Guard reduz à metade. É preciso tirar o número do golpe.</li>
        <li>Vulnerável só pode desviar. Focused permite rolar de novo uma vez.</li>
      </ul>

      <h2>Tamashi</h2>
      <ul>
        <li>Em cada turno age o personagem ou o Tamashi, e se move um ou outro.</li>
        <li>Se estiver na frente, o Tamashi pode receber o golpe.</li>
        <li>Se cair, volta a poder ser invocado depois de tantos turnos quanto o HP dele.</li>
      </ul>

      <button className="btn secondary" onClick={onBack}>Voltar</button>
    </div>
  )
}