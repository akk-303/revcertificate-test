import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import esbuild from 'esbuild'

const outDir = 'dist'
const assetsDir = path.join(outDir, 'assets')

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(assetsDir, { recursive: true })

if (fs.existsSync('public')) {
  fs.cpSync('public', outDir, { recursive: true })
}

const cssInput = fs.readFileSync('src/index.css', 'utf8')
await postcss([tailwindcss, autoprefixer]).process(cssInput, {
  from: 'src/index.css',
  to: 'assets/index.css',
}).then((result) => {
  fs.writeFileSync(path.join(assetsDir, 'index.css'), result.css)
})

await esbuild.build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  outfile: path.join(assetsDir, 'index.js'),
  format: 'esm',
  target: 'es2020',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})

let html = fs.readFileSync('index.html', 'utf8')
html = html.replace(/src="\/src\/main\.tsx"/, 'src="/assets/index.js"')
html = html.replace(
  /<link rel="icon" type="image\/svg\+xml" href="\/vite\.svg" \/>/,
  '',
)
fs.writeFileSync(path.join(outDir, 'index.html'), html)

console.log('Build complete')
