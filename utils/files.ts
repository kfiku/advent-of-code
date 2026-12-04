import { readFileSync, globSync } from 'node:fs'

export function readFile(filePath: string) {
  return readFileSync(filePath).toString()
}

export function glob(dirPath: string, pattern: string) {
  return globSync(globSync(pattern, {
    cwd: dirPath,
  }))
}

export function byLine(input: string) {
  return input.split('\n')
}

export function byLineAndLetter(input: string) {
  return input.split('\n').map((l) => l.split(''))
}

export function byLetter(input: string) {
  return input.split('')
}
