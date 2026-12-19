#!/bin/sh
set -e

mkdir -p dist/assets

# Copy public assets
if [ -d public ]; then
  cp -r public/* dist/
fi

# Build CSS with Tailwind
npx tailwindcss -i ./src/index.css -o ./dist/assets/index.css --minify

# Build JS with esbuild
npx esbuild src/main.tsx --bundle --outfile=./dist/assets/index.js --format=esm --target=es2020 --define:process.env.NODE_ENV="production"

# Process index.html
node -e "
const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');
h = h.replace(/src=\"\/src\/main\.tsx\"/, 'src=\"/assets/index.js\"');
h = h.replace(/<link rel=\"icon\" type=\"image\/svg\+xml\" href=\"\/vite\.svg\" \/>/, '');
fs.writeFileSync('dist/index.html', h);
console.log('Build complete');
"
