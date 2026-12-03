import { byLine } from '../../utils/files'
import { sum } from '../../utils/numbers'
import { type Answers, InputType, run } from '../../utils/run'

const answers: Answers = {
  test1: 5,
  input1: 285,
  test2: 196,
  input2: 912,
}

run(runFirstPart, runSecondPart, answers)

function runFirstPart(input: string, type: InputType) {
  const trees = byLine(input)
    .map((l) => l.split(''))
    .map((l, y) => {
      return l
        .map((t, x) => {
          if (t === '#') {
            return [x, y]
          }

          return false
        })
        .filter(Boolean)
    })
    .filter((l) => l.length)

  const matched = []

  for (let y = 0; y < trees.length; y++) {
    const line1 = trees[y]

    for (let x = 0; x < line1.length; x++) {
      const t1 = line1[x]

      for (let x2 = x + 1; x2 < line1.length; x2++) {
        const t2 = line1[x2]
        const radiusX = t2[0] - t1[0]

        for (let y2 = y + 1; y2 < trees.length; y2++) {
          const line2 = trees[y2]
          for (let x3 = 0; x3 < line2.length; x3++) {
            const t3 = line2[x3]
            const radiusY = t3[1] - t1[1]

            if (t1[0] === t3[0] && radiusX == radiusY) {
              for (let x4 = x3 + 1; x4 < line2.length; x4++) {
                const t4 = line2[x4]
                if (t2[0] === t4[0]) {
                  matched.push([t1, t2, t3, t4])
                  // console.log('1', t1, t2, t3, t4)
                }
              }
            }
          }
        }
      }
    }
  }

  return sum([matched.length])
}

function runSecondPart(input: string, type: InputType) {
  if (type === 'test') {
    input = `#######
#######
#######
#######
#######
#######
#######
`
  }
  const trees: [number, number][] = byLine(input)
    .map((l) => l.split(''))
    .flatMap((l, y) => {
      return l
        .map((t, x) => {
          if (t === '#') {
            return [x, y]
          }

          return false
        })
        .filter(Boolean)
    })
    .filter((l) => l.length)

  const matched = []

  for (let i1 = 0; i1 < trees.length; i1++) {
    const t1 = trees[i1]
    for (let i2 = i1 + 1; i2 < trees.length; i2++) {
      const t2 = trees[i2]
      const dis1 = distancePoints(t1, t2)

      for (let i3 = i2 + 1; i3 < trees.length; i3++) {
        const t3 = trees[i3]
        const dis21 = distancePoints(t1, t3)
        const dis22 = distancePoints(t2, t3)

        if (dis1 === dis21 || dis1 === dis22) {
          for (let i4 = i3 + 1; i4 < trees.length; i4++) {
            const t4 = trees[i4]
            const disses = [distancePoints(t1, t4), distancePoints(t2, t4), distancePoints(t3, t4)]
            const eq = disses.filter((d) => d === dis1).length

            if (eq === 2) {
              const diagonal = disses.find((d) => d !== dis1)
              const ddis = distance(dis1, dis1)

              if (Math.abs(ddis - diagonal) < 0.1) {
                matched.push([t1, t2, t3, t4])
              }
            }
          }
        }
      }
    }
  }

  return sum([matched.length])
}

function distancePoints(p1: [number, number], p2: [number, number]) {
  return distance(p1[0] - p2[0], p1[1] - p2[1])
}

function distance(a: number, b: number) {
  return Math.round(Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2)) * 1000) / 1000
}
