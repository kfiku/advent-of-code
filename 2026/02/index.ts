import { byLine } from '../../utils/files'
import { sum } from '../../utils/numbers'
import { type Answers, InputType, run } from '../../utils/run'

const answers: Answers = {
  test1: 16,
  input1: 3505,
  test2: 32,
  input2: 5869,
}

run(runFirstPart, runSecondPart, answers)

function runFirstPart(input: string, type: InputType) {
  const lines = byLine(input)[0].split('')
  const travel = 'roygbv'

  let currentPosition = 0
  let score = 0

  for (const color of lines) {
    const pos = travel.indexOf(color)
    let dis = pos - currentPosition
    if (dis <= 0) dis = travel.length + dis

    score += dis
    currentPosition = pos
  }

  return score
}

function runSecondPart(input: string, type: InputType) {
  let lines = byLine(input)[0].split('')
  const travel = 'roygbv'

  let score = 0
  const len = lines.length
  let currentPosition = 0
  for (let index = 0; index < len; index++) {
    let nextPos = currentPosition
    let max = 0

    for (const color of lines) {
      const pos = travel.indexOf(color)
      let dis = pos - currentPosition
      if (dis <= 0) dis = travel.length + dis

      if (dis > max) {
        max = dis
        nextPos = pos
      }
    }

    score += max
    currentPosition = nextPos
    const toRemove = lines.indexOf(travel[currentPosition])

    lines = lines.filter((_, id) => id !== toRemove)
  }

  return score
}
