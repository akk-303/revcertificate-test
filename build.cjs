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

execSync('./node_modules/.bin/tailwindcss -i ./src/index.css -o ./dist/assets/index.css --minify', {
  stdio: 'inherit',
})

execSync(
  './node_modules/.bin/esbuild src/main.tsx --bundle --outfile=./dist/assets/index.js --format=esm --target=es2020 --define:process.env.NODE_ENV="production"',
  { stdio: 'inherit' },
)

let html = fs.readFileSync('index.html', 'utf8')
html = html.replace(/src="\/src\/main\.tsx"/, 'src="/assets/index.js"')
html = html.replace(
  /<link rel="icon" type="image\/svg\+xml" href="\/vite\.svg" \/>/,
  '',
)
fs.writeFileSync(path.join(outDir, 'index.html'), html)

console.log('Build complete')
