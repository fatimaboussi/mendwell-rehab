import { writeFileSync } from 'node:fs'
import { tokensCss } from '../src/design/tokens.ts'
writeFileSync('src/styles/tokens.css', tokensCss())
console.log('wrote src/styles/tokens.css')
