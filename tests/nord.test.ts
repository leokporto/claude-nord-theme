import { expect, mock, test } from 'claude-code/testing'

import { COLORS, problems } from '../hooks/nord'

const FROM = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } } as const
const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

test('o Desktop aceita as cores', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  expect(problems.filter(line => line.includes('paints nothing'))).toEqual([])
  expect(COLORS.inputs.dark?.['gray-900']).toBe('#2e3440')
})

const luminance = (hex: string) =>
  [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
    const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255
    return sum + weight * (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  }, 0)

const ratio = (a: string | undefined, b: string | undefined) => {
  const [x, y] = [luminance(a ?? ''), luminance(b ?? '')]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// Regras do próprio Desktop, que checkColors não cobre: falhar em uma delas faz
// o app mostrar as cores dele sem avisar o mod.
test('passa nas regras extras do Desktop', async () => {
  const dark = COLORS.inputs.dark ?? {}
  const light = COLORS.inputs.light ?? {}

  expect(ratio(dark['gray-0'], dark['gray-550'])).toBeGreaterThan(1.8)
  expect(ratio(light['gray-0'], light['gray-700'])).toBeGreaterThan(1.8)
  expect(ratio(dark['gray-900'], dark['gray-450'])).toBeGreaterThan(2)
  expect(ratio(light['gray-0'], light['gray-450'])).toBeGreaterThan(2)
  expect(ratio('#ffffff', dark['gray-450'])).toBeGreaterThan(1.2)
  expect(ratio('#ffffff', light['gray-450'])).toBeGreaterThan(1.2)
  expect(ratio(dark['gray-50'], dark['gray-850'])).toBeGreaterThan(2)
  expect(ratio(light['gray-900'], light['gray-50'])).toBeGreaterThan(2)
  for (const surface of ['gray-900', 'gray-850', 'gray-830', 'gray-800']) {
    expect(ratio(dark['role-warning-100'], dark[surface])).toBeGreaterThan(4.5)
  }
})

test('liga em dark, troca de modo e desliga', async ($, on) => {
  const sets: unknown[] = []
  let cleared = 0
  mock.store(on)
  on('command.register', () => ({ value: { command: 'nord' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e.overrideColorScheme)
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('theme.clear', () => {
    cleared += 1
    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  await $.session.start(START)
  expect(sets).toEqual(['dark'])

  await $.command.run({ command: 'nord', args: 'light', ...FROM })
  await $.command.run({ command: 'nord', args: 'auto', ...FROM })
  expect(sets).toEqual(['dark', 'light', undefined])

  const off = await $.command.run({ command: 'nord', args: 'off', ...FROM })
  expect(off.text).toMatch(/desligado/)
  expect(cleared).toBe(1)

  // Desligado continua desligado na próxima sessão.
  await $.session.start(START)
  expect(sets.length).toBe(3)

  const wrong = await $.command.run({ command: 'nord', args: 'azul', ...FROM })
  expect(wrong.text).toMatch(/nord dark/)
})
