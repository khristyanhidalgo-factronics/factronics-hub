import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const excludedDirs = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  'coverage',
  'test-results',
  'playwright-report',
  '.gradle',
  'dev-dist',
  'content-local',
])
const binaryExtensions = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.ico',
  '.gif',
  '.pdf',
  '.apk',
  '.aab',
  '.jar',
  '.zip',
  '.woff',
  '.woff2',
  '.ttf',
  '.mp4',
  '.mov',
  '.webm',
  '.keystore',
  '.jks',
])
const secretPatterns = [
  { name: 'Supabase secret key', pattern: /sb_secret_[A-Za-z0-9_-]{10,}/ },
  { name: 'GitHub PAT', pattern: /github_pat_[A-Za-z0-9_]{20,}/ },
  { name: 'GitHub token', pattern: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: 'Private key', pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'AWS access key', pattern: /AKIA[0-9A-Z]{16}/ },
  {
    name: 'Supabase JWT',
    pattern: /eyJhbGciOi[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}/,
  },
  {
    name: 'Service role assignment',
    pattern: /SUPABASE_SERVICE_ROLE_KEY\s*=\s*[A-Za-z0-9._-]{8,}/,
  },
]

function trackedFiles() {
  if (existsSync(join(root, '.git'))) {
    try {
      const output = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
      return output.split('\0').filter(Boolean)
    } catch {
      // Fallback a recorrido del sistema de archivos.
    }
  }

  const files = []
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      if (excludedDirs.has(entry)) continue
      const full = join(dir, entry)
      const stats = statSync(full)
      if (stats.isDirectory()) walk(full)
      else files.push(relative(root, full))
    }
  }
  walk(root)
  return files
}

const files = trackedFiles()
const findings = []
let scanned = 0

for (const entry of files) {
  const absolute = join(root, entry)
  if (!existsSync(absolute)) continue
  const stats = statSync(absolute)
  const extension = absolute.slice(absolute.lastIndexOf('.')).toLowerCase()
  if (stats.isDirectory() || binaryExtensions.has(extension) || stats.size > 2_000_000) continue

  const relativePath = relative(root, absolute)
  if (relativePath === '.env.local' || relativePath.endsWith('/.env.local')) continue

  const content = readFileSync(absolute, 'utf8')
  scanned += 1
  for (const secret of secretPatterns) {
    if (secret.pattern.test(content)) {
      findings.push(`${relativePath}: posible ${secret.name}`)
    }
  }
}

if (existsSync(join(root, '.git'))) {
  try {
    execFileSync('git', ['ls-files', '--error-unmatch', '.env.local'], {
      cwd: root,
      stdio: 'ignore',
    })
    findings.push('.env.local está trackeado por Git')
  } catch {
    // Correcto: .env.local no está trackeado.
  }
}

const forbiddenTracked = files.filter(
  (file) => file === 'keystore.properties' || /\.(keystore|jks|p12|apk|aab)$/i.test(file),
)
if (forbiddenTracked.length > 0) {
  findings.push(`Archivos sensibles/binarios trackeados: ${forbiddenTracked.join(', ')}`)
}

if (findings.length > 0) {
  console.error('Secretos: FALLÓ')
  for (const finding of findings) console.error(` - ${finding}`)
  process.exit(1)
}

console.log(`Secretos: OK (${scanned} archivos de texto revisados, ${files.length} trackeados)`)
