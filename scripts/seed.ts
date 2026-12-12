/* ============================================================
 * SEED: envia as fichas de seed/characters/*.json ao Supabase.
 *
 *   npm run seed                  → envia todas as fichas
 *   npm run seed -- kinoe-sogenbi → envia só essa ficha
 *
 * Pode rodar quantas vezes quiser: quem já existe é ATUALIZADO,
 * e golpes, traits e add-ons do personagem são substituídos pelos
 * da ficha (o que você apagar do JSON some do banco também).
 *
 * Usa a chave SECRETA: roda só no seu computador, nunca no jogo.
 * ============================================================ */

import { createClient } from '@supabase/supabase-js'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/* ---------- formato das fichas ---------- */

type Sheet = {
  id: string
  name: string
  user_name: string
  partner_name: string | null
  title: string
  universe: string
  difficulty: number
  types: string[]
  portrait: string | null
  art: string | null
  health: number
  sanity: number
  tamashi: number | null
  speed: number
  die: number
  abilities: { name: string; text: string }[]
  moves: {
    section: string
    min: number
    name: string
    element: string
    category: string
    range: string
    text: string
    tags: string[]
    effects: unknown
  }[]
  spectacle: { name: string; text: string } | null
  finisher: { cost: number; name: string } | null
  traits: { name: string; note: string | null; text: string }[]
  add_ons: { name: string; image: string | null; flavor: string | null; text: string }[]
}

/* ---------- conexão ---------- */

const url = process.env.SUPABASE_URL
const secretKey = process.env.SUPABASE_SECRET_KEY
if (!url || !secretKey) {
  console.error('Faltam SUPABASE_URL e SUPABASE_SECRET_KEY no arquivo .env.local')
  process.exit(1)
}
const supabase = createClient(url, secretKey, { auth: { persistSession: false } })

/* ---------- leitura das fichas ---------- */

const folder = join(process.cwd(), 'seed', 'characters')
const only = process.argv[2]
const files = readdirSync(folder)
  .filter((f) => f.endsWith('.json'))
  .filter((f) => !only || f === `${only}.json`)

if (files.length === 0) {
  console.error(only ? `Ficha não encontrada: seed/characters/${only}.json` : 'Nenhuma ficha em seed/characters/')
  process.exit(1)
}

/** Lê e confere uma ficha. Devolve a lista de problemas encontrados. */
function check(file: string, sheet: Sheet): string[] {
  const problems: string[] = []
  const required = ['id', 'name', 'user_name', 'title', 'universe', 'difficulty', 'health', 'sanity', 'speed'] as const
  for (const key of required) {
    if (sheet[key] === undefined || sheet[key] === '') problems.push(`falta "${key}"`)
  }
  if (sheet.id && `${sheet.id}.json` !== file) problems.push(`o id "${sheet.id}" não bate com o nome do arquivo`)
  for (const key of ['abilities', 'moves', 'traits', 'add_ons', 'types'] as const) {
    if (!Array.isArray(sheet[key])) problems.push(`"${key}" precisa ser uma lista (use [] se estiver vazio)`)
  }
  return problems
}

const sheets: Sheet[] = []
let failed = false
for (const file of files) {
  try {
    const sheet = JSON.parse(readFileSync(join(folder, file), 'utf8')) as Sheet
    const problems = check(file, sheet)
    if (problems.length) {
      failed = true
      console.error(`✗ ${file}:\n   - ${problems.join('\n   - ')}`)
    } else {
      sheets.push(sheet)
    }
  } catch (error) {
    failed = true
    console.error(`✗ ${file}: JSON inválido (${(error as Error).message})`)
  }
}
if (failed) {
  console.error('\nNada foi enviado. Corrija as fichas acima e rode de novo.')
  process.exit(1)
}

/* traits com o mesmo nome precisam ter o mesmo texto em todas as fichas */
const traitTexts = new Map<string, { text: string; file: string }>()
for (const sheet of sheets) {
  for (const trait of sheet.traits) {
    const seen = traitTexts.get(trait.name)
    if (seen && seen.text !== trait.text) {
      console.warn(`⚠ Trait "${trait.name}" tem textos diferentes em ${seen.file} e ${sheet.id}. Vale o de ${sheet.id}.`)
    }
    traitTexts.set(trait.name, { text: trait.text, file: sheet.id })
  }
}

/* ---------- envio ---------- */

/** Para no primeiro erro do Supabase, mostrando qual ficha e qual etapa falhou. */
function stopOn(error: { message: string } | null, where: string) {
  if (!error) return
  console.error(`✗ ${where}: ${error.message}`)
  process.exit(1)
}

async function send(sheet: Sheet) {
  const { moves, traits, add_ons: addOns, ...character } = sheet

  /* 1. o personagem (cria ou atualiza pelo id) */
  const { error: characterError } = await supabase.from('characters').upsert(character)
  stopOn(characterError, `${sheet.id} · personagem`)

  /* 2. os traits (o texto fica guardado uma vez só, pelo nome) */
  if (traits.length) {
    const rows = traits.map(({ name, text }) => ({ name, text }))
    const { error } = await supabase.from('traits').upsert(rows)
    stopOn(error, `${sheet.id} · traits`)
  }

  /* 3. apaga o que era deste personagem e insere de novo, na ordem da ficha */
  for (const table of ['moves', 'character_traits', 'add_ons']) {
    const { error } = await supabase.from(table).delete().eq('character_id', sheet.id)
    stopOn(error, `${sheet.id} · limpar ${table}`)
  }

  if (moves.length) {
    const rows = moves.map((move, position) => ({ ...move, character_id: sheet.id, position }))
    const { error } = await supabase.from('moves').insert(rows)
    stopOn(error, `${sheet.id} · golpes`)
  }
  if (traits.length) {
    const rows = traits.map((trait, position) => ({
      character_id: sheet.id, trait_name: trait.name, note: trait.note, position,
    }))
    const { error } = await supabase.from('character_traits').insert(rows)
    stopOn(error, `${sheet.id} · traits do personagem`)
  }
  if (addOns.length) {
    const rows = addOns.map((addOn, position) => ({ ...addOn, character_id: sheet.id, position }))
    const { error } = await supabase.from('add_ons').insert(rows)
    stopOn(error, `${sheet.id} · add-ons`)
  }

  console.log(`✓ ${sheet.name}: ${moves.length} golpes, ${traits.length} traits, ${addOns.length} add-ons`)
}

for (const sheet of sheets) await send(sheet)
console.log(`\nPronto: ${sheets.length} personagem(ns) enviados.`)