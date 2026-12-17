import { expect, mock, test } from 'claude-code/testing'

import { COLORS, problems } from '../hooks/nord'

const FROM = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 80 } } as const
const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

test('o Desktop aceita as cores', async () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  expect(problems.filter(line => line.includes('paints nothing'))).toEqual([])
  expect(COLORS.inputs.dark?.['gray-900']).toBe('#2e3440')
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
