import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
const result = await build({
  entryPoints:['src/main.js'], bundle:true, minify:true, target:'es2022',
  legalComments:'inline', write:false, loader:{'.glsl':'text'}
})
const shell = await readFile('src/viewer.html','utf8')
const license = await readFile('node_modules/three/LICENSE','utf8')
await writeFile('index.html', shell.replace('<!-- bundle -->',()=>`<!-- Three.js\n${license} -->\n<script>${result.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script')}</script>`))
