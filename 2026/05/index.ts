import { sum } from '../../utils/numbers'
import { type Answers, InputType, run } from '../../utils/run'

const answers: Answers = {
  input1: 14373,
  input2: 0,
}

run(runFirstPart, runSecondPart, answers)

function runFirstPart(input: string, type: InputType) {
  const buttons = getButtons(input)
  const results = new Map<number, number>()

  rec(0, buttons, results, 2)

  return sum([...results].map((r) => r[0]))
}

function runSecondPart(input: string, type: InputType) {
  const buttons = getButtons(input)
  const results = new Map<number, number>()

  rec(0, buttons, results, 100000)

  return sum([...results].map((r) => r[0]))
}

function rec(screen: number, buttons: Buttons[], results: Map<number, number>, depth: number) {
  for (const btn of buttons) {
    if (btn.shouldTest(screen)) {
      let screen1 = btn.press(screen)

      if (screen1 < 10000) {
        const val = results.get(screen1) ?? 0
        if (val < 3) {
          results.set(screen1, val + 1)

          if (depth > 0) {
            rec(screen1, buttons, results, depth - 1)
          }
        }
      }
    }
  }
}

type Buttons = ReturnType<typeof getButton>

function getButtons(input: string) {
  return input
    .split(' ')
    .map((btn) => btn.replaceAll(/(\[|\])/g, ''))
    .map((btn) => getButton(btn))
}

function getButton(btnString: string) {
  if (btnString.includes('->')) {
    const splits = btnString.split('->')
    const digit = +splits[0]
    const replacer = +splits[1]

    return {
      btn: btnString,
      shouldTest: (num: number) => num.toString().includes(digit),
      press: (num: number) => +num.toString().replaceAll(digit, replacer),
    }
  }
  if (btnString.includes('/')) {
    const divider = +btnString.replace('/', '')

    return {
      btn: btnString,
      shouldTest: (num: number) => num !== 0 && num > divider,
      press: (num: number) => Math.floor(num / divider),
    }
  }
  if (btnString.includes('*')) {
    const multiplier = +btnString.replace('*', '')

    return {
      btn: btnString,
      shouldTest: (num: number) => num !== 0 && num * multiplier < 10000,
      press: (num: number) => num * multiplier,
    }
  }
  if (btnString === 'bksp') {
    return {
      btn: btnString,
      shouldTest: (num: number) => num > 9,
      press: (num: number) => +num.toString().slice(0, -1),
    }
  }
  if (btnString === 'oct') {
    return {
      btn: btnString,
      shouldTest: (num: number) => num !== 0 && num !== 4096,
      press: (num: number) => +num.toString(8),
    }
  }

  // regular digit
  const digit = +btnString
  return {
    btn: btnString,
    shouldTest: (num: number) => num < 10000 - 9,
    press: (num: number) => (num === 0 ? digit : +(num + '' + digit)),
  }
}
