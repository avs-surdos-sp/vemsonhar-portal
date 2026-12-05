import { execFile } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { promisify } from 'node:util'

const exec = promisify(execFile)
const sourceFile = /\.(?:css|[jt]sx)$/
const tokenName = /--avs[\w-]*(?=\s*[:),\]])/g
const validTokenName = /^--avs-[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/
const hexColor = /(?<![\\\w/])#(?:[a-f\d]{8}|[a-f\d]{6}|[a-f\d]{4}|[a-f\d]{3})(?![\w-])/gi
const tokenFile = 'src/styles/tokens.css'
const colorDefinition = /^\s*--avs-color-[a-z0-9-]+\s*:\s*#[a-f\d]+\s*;?\s*$/i

async function git(...args) {
  const { stdout } = await exec('git', args, { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 })
  return stdout
}

async function paths(...args) {
  return (await git(...args)).split('\0').filter((path) => sourceFile.test(path))
}

function violations(file, source) {
  const results = []
  const lines = source.replace(/\/\*[\s\S]*?\*\//g, (comment) =>
    comment.replace(/[^\r\n]/g, ' ')).split(/\r?\n/)

  for (const [index, line] of lines.entries()) {
    if (line.trimStart().startsWith('//')) continue

    // Fragmentos de links do JSX não são declarações de cor.
    const text = file.endsWith('.css') ? line : line.replace(
      /\bhref\s*=\s*(?:\{\s*)?(["'\x60])#[^"'\x60]+\1/g,
      '',
    )
    const add = (kind, value) => results.push({
      file, line: index + 1, context: text.trim(), kind, value,
    })

    for (const [name] of text.matchAll(tokenName)) {
      if (!validTokenName.test(name)) add('nome de token inválido', name)
    }

    if (file === tokenFile && colorDefinition.test(text)) continue
    for (const match of text.matchAll(hexColor)) {
      const [color] = match
      const rest = text.slice(match.index + color.length)
      if (file.endsWith('.css') && /^[^;{}]*\{/.test(rest)) continue
      add('use um token para a cor', color)
    }
  }

  return results
}

function key({ kind, value }) {
  return kind + ':' + (kind === 'use um token para a cor' ? value.toLowerCase() : value)
}

const base = (await git('rev-parse', '--verify', '--end-of-options', (process.argv[2] ?? 'HEAD') + '^{commit}')).trim()
const [changed, untracked, baselinePaths] = await Promise.all([
  paths('diff', '--name-only', '--no-renames', '-z', base, '--', 'src'),
  paths('ls-files', '--others', '--exclude-standard', '-z', '--', 'src'),
  paths('ls-tree', '-r', '--name-only', '-z', base, '--', 'src'),
])
const baseline = new Set(baselinePaths)
const previous = []
const current = []

for (const file of new Set([...changed, ...untracked])) {
  if (baseline.has(file)) {
    previous.push(...violations(file, await git('show', base + ':' + file)))
  }
  const source = await readFile(file, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return ''
    throw error
  })
  current.push(...violations(file, source))
}

function removeExisting(existing, candidates, fingerprint) {
  const matched = new Set()
  const byKey = new Map()

  for (const item of existing) {
    const signature = fingerprint(item)
    if (!byKey.has(signature)) byKey.set(signature, [])
    byKey.get(signature).push(item)
  }

  const remaining = candidates.filter((item) => {
    const match = byKey.get(fingerprint(item))?.pop()
    if (!match) return true
    matched.add(match)
    return false
  })

  return [existing.filter((item) => !matched.has(item)), remaining]
}

// Consome primeiro as ocorrências preservadas, inclusive em arquivos movidos.
const [editedBaseline, edited] = removeExisting(previous, current, (item) => item.context + '\0' + key(item))
const [, newViolations] = removeExisting(editedBaseline, edited, (item) => item.file + '\0' + key(item))

for (const { file, line, kind, value } of newViolations) {
  console.error(file + ':' + line + ' — ' + kind + ' (' + value + ')')
}

if (newViolations.length > 0) process.exitCode = 1
else console.log('Nenhuma nova violação de tokens nos arquivos alterados.')
