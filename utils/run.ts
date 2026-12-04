import { glob, readFile } from './files'

export interface Answers {
  test1?: number | string | bigint
  input1: number | string | bigint
  test2?: number | string | bigint
  input2: number | string | bigint
}

export type InputType = 'test' | 'input'

export async function run(runFirstPart, runSecondPart, answers: Answers) {
  try {
    const input = readFile('./input.txt')
    const test1Inputs = getTestInputs(answers, 1)
    const test2Inputs = getTestInputs(answers, 2)
    let startTime = 0

    for (const test of test1Inputs) {
      startTime = performance.now()
      const test1result = await runFirstPart(test.text, 'test')
      printResult('test1', test1result, { test1: test.answer } as Answers, startTime)
    }

    startTime = performance.now()
    const input1result = await runFirstPart(input, 'input')
    printResult('input1', input1result, answers, startTime)

    for (const test of test2Inputs) {
      startTime = performance.now()
      const test2result = await runSecondPart(test.text, 'test')
      printResult('test2', test2result, { test2: test.answer } as Answers, startTime)
    }

    startTime = performance.now()
    const input2result = await runSecondPart(input, 'input')
    printResult('input2', input2result, answers, startTime)

    console.log('-----')
  } catch (error) {
    if (error.message !== 'FAIL') {
      console.log(error)
    }
  }
}

function getTestInputs(answers: Answers, part: 1 | 2): { answer: number | string | bigint; text: string }[] {
  const answer = answers[`test${part}`]

  if (answer) {
    return [{ text: readFile(`./test.txt`), answer: answer }]
  }

  const files = glob('./', `test${part}*.txt`)

  return files.map((f: string) => {
    const [answer, ...txt] = readFile(f).split("\n")

    return {answer: +answer, text: txt.join('\n')}
  })
}

function printResult(key: keyof Answers, value: number | string, answers: Answers, startTime: number) {
  const expected = answers[key]
  const ok = value === expected
  const time = ((performance.now() - startTime) / 1000).toFixed(4) + 's'

  if (ok) {
    log(key, `✓ ${value}`, time)
  } else {
    log(key, `x ${value} (OK: ${expected})`, time)

    throw new Error('FAIL')
  }
}

function log(key: string, result: number | string, time: string) {
  console.log(key.padStart(6) + '\t', result.toString().padEnd(15) + '\t', time + '\t')
}

// 1662    0.0031s
