const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

const outDir = 'dist'
const assetsDir = path.join(outDir, 'assets')

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(assetsDir, { recursive: true })

if (fs.existsSync('public')) {
  fs.cpSync('public', outDir, { recursive: true })
}

try {
  console.log('Running esbuild...')
  const result = execSync(
    'node ./node_modules/esbuild/lib/main.js src/main.tsx --bundle --outfile=' + path.join(assetsDir, 'index.js') + ' --format=esm --target=es2020 --define:process.env.NODE_ENV="production"',
    { stdio: 'pipe', encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
  )
  console.log('esbuild stdout:', result.stdout)
  console.log('esbuild stderr:', result.stderr)
} catch (err) {
  console.error('esbuild failed:')
  console.error('stdout:', err.stdout)
  console.error('stderr:', err.stderr)
  console.error('message:', err.message)
  process.exit(1)
}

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
