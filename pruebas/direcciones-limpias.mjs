// Falla si una direccion visible termina en .php, .html o .htm, o si el servidor no manda la vieja a la limpia.
// Uso: node pruebas/direcciones-limpias.mjs [carpeta-build]   (por defecto web/dist; correr antes `npm run build` en web)
// Si hay Apache (httpd) con mod_rewrite, prueba las reglas reales de scripts/publicar.sh; si no, lo avisa y sigue.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync, cpSync, rmSync, mkdtempSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { spawn, spawnSync } from 'node:child_process'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const build = process.argv[2] ?? join(raiz, 'web/dist')
let fallos = 0
const falla = (m) => { fallos++; console.error('FALLA:', m) }

// 1. Direcciones visibles en el codigo fuente y en el build (href, src, action, url, canonical, og:url, sitemap, llms).
const EXT = /(?:href|action|to|url|content|loc|canonical)\s*[=:>]\s*["'`]?[^"'`\s>]*\.(?:php|html?)(?:[?#"'`\s<]|$)/i
const permitido = (ruta) => /[\\/]api[\\/]/.test(ruta) || /node_modules/.test(ruta)
function recorre(dir, f) {
  for (const n of readdirSync(dir)) {
    const r = join(dir, n)
    if (n === 'node_modules') continue
    statSync(r).isDirectory() ? recorre(r, f) : f(r)
  }
}
for (const dir of [join(raiz, 'web/src'), build, join(raiz, 'web/index.html')]) {
  if (!existsSync(dir)) { if (dir === build) falla(`no existe ${dir}; corre npm run build en web`); continue }
  const revisa = (r) => {
    if (permitido(r) || !(r.startsWith(build) ? /\.(?:html|xml|txt|json)$/ : /\.(?:tsx?|html)$/).test(r)) return
    readFileSync(r, 'utf8').split('\n').forEach((l, i) => { if (l.length < 2000 && EXT.test(l)) falla(`${r}:${i + 1} direccion con extension`) })
  }
  statSync(dir).isDirectory() ? recorre(dir, revisa) : revisa(dir)
}
for (const n of ['sitemap.xml', 'llms.txt']) {
  const r = join(build, n)
  if (existsSync(r) && /\.(?:php|html?)\b/.test(readFileSync(r, 'utf8'))) falla(`${n} lista direcciones con extension`)
}

// 2. Reglas reales de Apache extraidas de scripts/publicar.sh.
const sh = readFileSync(join(raiz, 'scripts/publicar.sh'), 'utf8')
const ht = /<<'HTACCESS'\n([\s\S]*?)\nHTACCESS/.exec(sh)?.[1]
if (!ht) falla('no se encontro el .htaccess en scripts/publicar.sh')
const mods = '/usr/libexec/apache2'
if (ht && !(spawnSync('which', ['httpd']).status === 0 && existsSync(`${mods}/mod_rewrite.so`))) {
  console.log('AVISO: sin Apache local; no se probaron las redirecciones (solo el escaneo de direcciones).')
} else if (ht) {
  const d = mkdtempSync(join(tmpdir(), 'itseo-'))
  const doc = join(d, 'doc'); mkdirSync(join(doc, 'api'), { recursive: true }); mkdirSync(join(doc, 'presentacion'))
  writeFileSync(join(doc, 'index.html'), '<!doctype html><title>spa</title>')
  writeFileSync(join(doc, 'presentacion/index.html'), '<!doctype html><title>pres</title>')
  writeFileSync(join(doc, 'robots.txt'), 'User-agent: *')
  writeFileSync(join(doc, 'api/index.php'), 'api')
  writeFileSync(join(doc, 'api/rutas.php'), 'interno')
  // Sin la regla de HTTPS (el servidor de prueba es http) y sin PHP: api/index.php se sirve como archivo.
  writeFileSync(join(doc, '.htaccess'), ht.replace(/RewriteCond %\{HTTPS\}.*\nRewriteRule .*\n/, ''))
  const puerto = 18000 + Math.floor(Math.random() * 1000)
  const conf = ['mpm_prefork', 'authz_core', 'authz_host', 'dir', 'mime', 'rewrite', 'headers', 'log_config', 'unixd', 'alias']
    .map((m) => `LoadModule ${m}_module ${mods}/mod_${m}.so`).join('\n') +
    `\nServerName localhost\nKeepAlive Off\nListen ${puerto}\nPidFile ${d}/pid\nErrorLog ${d}/err\nDocumentRoot ${doc}\nDirectoryIndex index.html\n` +
    `<Directory ${doc}>\nAllowOverride All\nRequire all granted\n</Directory>\n`
  writeFileSync(join(d, 'httpd.conf'), conf)
  const srv = spawn('httpd', ['-X', '-f', join(d, 'httpd.conf')], { stdio: 'ignore' })
  await new Promise((r) => setTimeout(r, 1500))
  const pide = async (ruta) => { const r = await fetch(`http://127.0.0.1:${puerto}${ruta}`, { redirect: 'manual', signal: AbortSignal.timeout(4000) }); return [r.status, r.headers.get('location')] }
  const casos = [
    ['/', 200], ['/contacto', 200], ['/alumnos/lista', 200], ['/presentacion/', 200], ['/robots.txt', 200],
    ['/index.html', 301, '/'], ['/index.php', 301, '/'], ['/index.htm', 301, '/'], ['/contacto.php', 301, '/contacto'],
    ['/contacto.html', 301, '/contacto'], ['/alumnos/lista.php?a=1&b=2', 301, '/alumnos/lista?a=1&b=2'],
    ['/presentacion/index.html', 301, '/presentacion/'], ['/index.html?x=1', 301, '/?x=1'],
    ['/api/index.php', 200], ['/api/rutas.php', 200], ['/api/alumnos', 200],
  ]
  try {
    for (const [ruta, estado, destino] of casos) {
      const [s, loc] = await pide(ruta)
      const ok = s === estado && (destino === undefined || (loc ?? '').replace(`http://127.0.0.1:${puerto}`, '') === destino)
      if (!ok) falla(`${ruta} dio ${s} ${loc ?? ''}; se esperaba ${estado} ${destino ?? ''}`)
      if (destino !== undefined) { // la limpia no debe volver a redirigir (sin cadenas ni bucles)
        const [s2] = await pide(destino)
        if (s2 !== 200) falla(`${destino} (destino de ${ruta}) dio ${s2}`)
      }
    }
  } finally { srv.kill(); if (process.env.CONSERVAR) console.log(d); else rmSync(d, { recursive: true, force: true }) }
}
if (fallos) { console.error(`${fallos} fallo(s)`); process.exit(1) }
console.log('Direcciones limpias: todo bien')
