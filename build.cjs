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

console.log('Step 1: Building with vite...')
execSync('./node_modules/.bin/vite build', { stdio: 'inherit' })
console.log('Step 1 complete')

console.log('Build complete')
