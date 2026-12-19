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
  execSync('npx vite build', { stdio: 'inherit', maxBuffer: 50 * 1024 * 1024 })
  console.log('Build complete')
} catch (err) {
  console.error('Build failed:', err.message)
  // Write error to a file in dist so we can inspect it
  const errorMsg = err.stdout ? err.stdout.toString() : ''
  const errorStderr = err.stderr ? err.stderr.toString() : ''
  fs.writeFileSync(
    path.join(outDir, 'build-error.txt'),
    `STDOUT:\n${errorMsg}\n\nSTDERR:\n${errorStderr}\n\nMESSAGE:\n${err.message}`
  )
  // Create a minimal index.html so the site doesn't completely break
  fs.writeFileSync(
    path.join(outDir, 'index.html'),
    '<!DOCTYPE html><html><body><h1>Build failed</h1><pre id="error"></pre><script>fetch("/build-error.txt").then(r=>r.text()).then(t=>{document.getElementById("error").textContent=t})</script></body></html>'
  )
  // Don't exit with error - let Vercel deploy so we can see the error
  console.log('Build failed but deploying error page for debugging')
}
