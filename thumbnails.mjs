import {execFileSync} from 'node:child_process'
import {mkdirSync, readFileSync} from 'node:fs'
import {collections, coverShots, spotlight} from './content.js'

// Full-resolution artwork and screenshots stay on the detail pages.
const games = JSON.parse(readFileSync('projects.json', 'utf8'))
const selected = new Set(process.argv.slice(2))
const leads = new Set([spotlight[0][0], ...collections.map(c => c.games[0])])
mkdirSync('assets/thumbs', {recursive:true})

function preview(id, source, width) {
  if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid preview id: ' + id)
  const file = `assets/thumbs/${id}.webp`
  execFileSync('cwebp', ['-quiet', '-resize', String(width), '0', '-q', '80', source, '-o', file])
  console.log(file)
}

for (const game of games) {
  if (selected.size && !selected.has(game.id)) continue
  const shot = game.screenshots[coverShots[game.id]] || game.screenshots[0]
  preview(game.id, shot.src, leads.has(game.id) ? 1080 : 680)
}
if (!selected.size) {
  preview('studio-art', 'assets/studio.webp', 1152)
  preview('memory-art', 'assets/memory.webp', 880)
  for (const [id] of spotlight) preview('stage-' + id, `assets/stage/${id}.jpg`, 400)
}
