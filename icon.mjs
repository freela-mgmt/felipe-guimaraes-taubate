import {readFileSync, writeFileSync, copyFileSync} from 'node:fs'
const page = 'apps/web/out/index.html'
const html = readFileSync(page, 'utf8')
const link = '<link rel="icon" type="image/png" href="/felipe-guimaraes-taubate/mark.png"/>'
copyFileSync('apps/web/public/mark.png', 'apps/web/out/mark.png')
if (!html.includes(link)) writeFileSync(page, html.replace('</head>', link + '</head>'))
// Use a fresh asset path for a shared chunk cached as missing by a Pages edge.
const previous = '814-1e3332e2f77b9f6c.js'
const fresh = 'workshop-1e3332e2f77b9f6c.js'
if (html.includes(previous)) {
 const dir = 'apps/web/out/_next/static/chunks/'
 copyFileSync(dir + previous, dir + fresh)
 for (const target of ['index.html','404.html','404/index.html','_not-found/index.html']) {
  const file = 'apps/web/out/' + target
  writeFileSync(file,readFileSync(file,'utf8').replaceAll(previous,fresh))
 }
}
