import type { EngineInterface, Register } from 'claude-code'

import { COLORS } from './nord'

const MODES = ['dark', 'light', 'auto', 'off'] as const
type Mode = (typeof MODES)[number]

const isMode = (value: unknown): value is Mode => MODES.some(mode => mode === value)

const paint = ($: EngineInterface, mode: Exclude<Mode, 'off'>) =>
  $.theme.set(mode === 'auto' ? { colors: COLORS } : { colors: COLORS, overrideColorScheme: mode })

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'nord',
      description: 'Tema Nord: dark, light, auto (segue o app) ou off',
      argumentHint: 'dark | light | auto | off',
    })

    const saved = await $.store.get('mode')
    const mode = isMode(saved) ? saved : 'dark'

    if (mode !== 'off') {
      const set = await paint($, mode)

      if (!set.isDrawn) {
        $.ui.log(`Nord: ${set.reason}`)
      }
    }

    return next(e)
  })

  on('command.run', { command: 'nord' }, async ($, e) => {
    const asked = e.args.trim().toLowerCase() || 'dark'

    if (!isMode(asked)) {
      return { text: 'Use /nord dark, /nord light, /nord auto ou /nord off.' }
    }
    await $.store.set('mode', asked)

    if (asked === 'off') {
      await $.theme.clear()

      return { text: 'Tema Nord desligado. Para voltar: /nord dark.' }
    }
    const set = await paint($, asked)

    return { text: set.isDrawn ? `Tema Nord ligado (${asked}).` : `Nord não aparece aqui: ${set.reason}` }
  })
}
