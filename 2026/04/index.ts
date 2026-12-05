import { byLine } from '../../utils/files'
import { sum } from '../../utils/numbers'
import { type Answers, InputType, run } from '../../utils/run'

const answers: Answers = {
  // test1: 16,
  input1: 7897,
  // test2: 16,
  input2: 0,
}

const colors = 'roygbv'

run(runFirstPart, runSecondPart, answers)

function runFirstPart(input: string, type: InputType) {
  const lines = byLine(input).map((line) => {
    let instruction = ''
    let li = 0

    while (!check(instruction, line)) {
      const letter = line[li]
      if (!letter) {
        break
      }

      if (letter === '?') {
        instruction += 'X'
        li++

        const i2 = replaceX(instruction, line)
        if (i2) {
          return i2
        }
      } else {
        instruction += letter
        li++

        if (instruction.includes('X')) {
          if (check(letter, line)) {
            return 1
          }

          const i2 = replaceX(instruction, line)
          if (i2) {
            return i2
          }
        }
      }
    }

    return instruction.length ?? 0
  })

  return sum(lines)
}


function check(instruction: string, line: string) {
  if (!instruction) {
    return false
  }

  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    const ii = i % instruction.length
    const ic = instruction[ii]

    if(c !== ic && c !== "?") {
      return false
    }
  }

  return true
}

function replaceX(instruction: string, line: string): number | undefined {
  const ii = instruction.indexOf('X')

  if (ii >= 0) {
    for (const c of colors) {
      const i2 = replaceAt(instruction, ii, c)

      if (check(i2, line)) {
        return i2.length
      }

      const i3 = replaceX(i2, line)

      if (i3) {
        return i3
      }
    }
  }
}

function runSecondPart(input: string, type: InputType) {
  const singleLineInput = input.replaceAll('\n', '')

  const res = runFirstPart(singleLineInput, type)

  return res
}

function replaceAt(str: string, index: number, replacement: string): string {
  return str.slice(0, index) + replacement + str.slice(index + 1)
}
