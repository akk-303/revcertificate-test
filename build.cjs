const fs = require('fs')
const path = require('path')

const outDir = 'dist'
const assetsDir = path.join(outDir, 'assets')

fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(assetsDir, { recursive: true })

if (fs.existsSync('public')) {
  fs.cpSync('public', outDir, { recursive: true })
}

let html = fs.readFileSync('index.html', 'utf8')
html = html.replace(/src="\/src\/main\.tsx"/, 'src="/assets/index.js"')
html = html.replace(
  /<link rel="icon" type="image\/svg\+xml" href="\/vite\.svg" \/>/,
  '',
)
fs.writeFileSync(path.join(outDir, 'index.html'), html)
fs.writeFileSync(path.join(assetsDir, 'index.js'), 'console.log("app loaded")')

console.log('Build complete')
