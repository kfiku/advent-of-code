import { multiply } from '../../2023/utils/utils'
import { byLine } from '../../utils/files'
import { sum } from '../../utils/numbers'
import { type Answers, InputType, run } from '../../utils/run'

const answers: Answers = {
  test1: 186276,
  input1: 289762200,
  test2: 193050,
  input2: 67156852,
}

run(runFirstPart, runSecondPart, answers)

function runFirstPart(input: string, type: InputType) {
  const lines = byLine(input)

  const map: Record<string, number> = {}
  for (const id of lines) {
    const curr = map[id] ?? 0
    map[id] = curr + 1
  }

  const [[a], [b], [c]] = Object.entries(map).sort(([_a, a], [_b, b]) => b - a)

  return multiply([+a, +b, +c])
}

function runSecondPart(input: string, type: InputType) {
  const lines = byLine(input)

  const map: Record<string, number> = {}
  for (const id of lines) {
    const curr = map[id] ?? 0
    map[id] = curr + 1
  }

  const [[a], [b], [c]] = Object.entries(map).sort(([_a, a], [_b, b]) => a - b)

  return multiply([+a, +b, +c])
}
