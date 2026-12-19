const fs = require('fs')
const path = require('path')
const esbuild = require('esbuild')

const outDir = 'dist'
const assetsDir = path.join(outDir, 'assets')

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(assetsDir, { recursive: true })

if (fs.existsSync('public')) {
  fs.cpSync('public', outDir, { recursive: true })
}

console.log('Step 1: Building JS with esbuild...')
esbuild.buildSync({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  outfile: path.join(assetsDir, 'index.js'),
  format: 'esm',
  target: 'es2020',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})
console.log('Step 1 complete')

console.log('Step 2: Copying CSS...')
fs.copyFileSync('src/index.css', path.join(assetsDir, 'index.css'))
console.log('Step 2 complete')

console.log('Step 3: Processing index.html...')
let html = fs.readFileSync('index.html', 'utf8')
html = html.replace(/src="\/src\/main\.tsx"/, 'src="/assets/index.js"')
html = html.replace(
  /<link rel="icon" type="image\/svg\+xml" href="\/vite\.svg" \/>/,
  '',
)
fs.writeFileSync(path.join(outDir, 'index.html'), html)
console.log('Step 3 complete')

console.log('Build complete')
