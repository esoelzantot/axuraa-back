// tsc only emits code and JSON; copy the other files the server reads at runtime
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'

mkdirSync('dist/constants', { recursive: true })
for (const file of readdirSync('src/constants')) {
  if (/\.(md|pdf)$/.test(file)) {
    copyFileSync(`src/constants/${file}`, `dist/constants/${file}`)
  }
}
