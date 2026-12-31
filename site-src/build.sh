#!/bin/sh
# Builds site/mark.js. Run in this folder: sh build.sh
set -e
npm install --no-save --no-audit --no-fund three@0.170.0 esbuild@0.24.0
npx esbuild mark.js --bundle --minify --format=esm --target=es2020 --legal-comments=inline --outfile=../site/mark.js
