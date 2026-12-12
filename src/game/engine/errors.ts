/**
 * Erro de regra: a ação pedida não é permitida (ex.: "Fora de alcance").
 * A tela mostra a mensagem como aviso, sem derrubar o jogo.
 */
export class RuleError extends Error {}

export function fail(message: string): never {
  throw new RuleError(message)
}