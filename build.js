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

// Process CSS with PostCSS programmatically
const postcss = require('postcss')
const tailwindcss = require('tailwindcss')
const autoprefixer = require('autoprefixer')

const cssInput = fs.readFileSync('src/index.css', 'utf8')
postcss([tailwindcss, autoprefixer])
  .process(cssInput, { from: 'src/index.css', to: 'assets/index.css' })
  .then((result) => {
    fs.writeFileSync(path.join(assetsDir, 'index.css'), result.css)

    // Build JS with esbuild
    execSync(
      `npx esbuild src/main.tsx --bundle --outfile=${path.join(
        assetsDir,
        'index.js',
      )} --format=esm --target=es2020 --define:process.env.NODE_ENV="production"`,
      { stdio: 'inherit' },
    )

    // Process index.html
    let html = fs.readFileSync('index.html', 'utf8')
    html = html.replace(/src="\/src\/main\.tsx"/, 'src="/assets/index.js"')
    html = html.replace(
      /<link rel="icon" type="image\/svg\+xml" href="\/vite\.svg" \/>/,
      '',
    )
    fs.writeFileSync(path.join(outDir, 'index.html'), html)

    console.log('Build complete')
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
