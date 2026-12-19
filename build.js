import { build } from 'esbuild'
import fs from 'fs'
import path from 'path'

const outDir = 'dist'
fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(path.join(outDir, 'assets'), { recursive: true })

// Copy public assets
if (fs.existsSync('public')) {
  fs.cpSync('public', outDir, { recursive: true })
}

await build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  outfile: path.join(outDir, 'assets', 'index.js'),
  format: 'esm',
  logLevel: 'info',
  plugins: [
    {
      name: 'react-refresh',
      setup(build) {
        build.onResolve({ filter: /react-refresh/ }, () => ({ path: '' }))
      },
    },
  ],
})

console.log('Build complete')
