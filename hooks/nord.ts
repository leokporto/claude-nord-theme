import type { ThemeColors } from 'claude-code'

import { checkColors, makeColors } from './make-colors.js'

// Paleta oficial: https://www.nordtheme.com
export const NORD = {
  nord0: '#2e3440',
  nord1: '#3b4252',
  nord2: '#434c5e',
  nord3: '#4c566a',
  nord4: '#d8dee9',
  nord5: '#e5e9f0',
  nord6: '#eceff4',
  nord7: '#8fbcbb',
  nord8: '#88c0d0',
  nord9: '#81a1c1',
  nord10: '#5e81ac',
  nord11: '#bf616a',
  nord12: '#d08770',
  nord13: '#ebcb8b',
  nord14: '#a3be8c',
  nord15: '#b48ead',
} as const

// Mesmo matiz da cor de origem; só a luminosidade muda, até o texto chegar a
// 4.5:1 (no vermelho e no laranja a saturação também cai, para não virar rosa).
export const ON_DARK = {
  muted: '#b9c5dc', // nord3 clareado
  accent: '#94ccdc', // nord8 clareado
  danger: '#f0abaf', // nord11 clareado
  success: '#afcb98', // nord14 clareado
  pro: '#d9b2d2', // nord15 clareado
  added: '#c8e4b1', // nord14 clareado
  removed: '#ffcfd1', // nord11 clareado
  modified: '#f8d898', // nord13 clareado
  merged: '#f4d3ed', // nord15 clareado
  conflicting: '#ffd0c2', // nord12 clareado
} as const

export const ON_LIGHT = {
  accent: '#40618a', // nord10 escurecido
  accentFill: '#4c6e98', // nord10 escurecido
  danger: '#9a404b', // nord11 escurecido
  success: '#50683a', // nord14 escurecido
  warning: '#7a5d1b', // nord13 escurecido
  pro: '#775471', // nord15 escurecido
  added: '#455c2e', // nord14 escurecido
  removed: '#8f3642', // nord11 escurecido
  modified: '#6d5108', // nord13 escurecido
  merged: '#6c4a66', // nord15 escurecido
  conflicting: '#84422d', // nord12 escurecido
} as const

// nord0 escurecido, para o texto sobre botões nord11 e nord15.
export const INK = '#0d121d'

// Hover dos botões coloridos: a cor Nord um passo mais clara ou mais escura.
export const HOVER = {
  danger: '#cc6d75', // nord11 clareado
  success: '#95b07e', // nord14 escurecido
  warning: '#dcbc7d', // nord13 escurecido
  pro: '#c09ab9', // nord15 clareado
} as const

const { theme: made } = makeColors({
  label: 'Nord',
  dark: {
    gray: {
      anchors: {
        'surface-0': NORD.nord0,
        'surface-1': NORD.nord1,
        'surface-2': NORD.nord1,
        'surface-3': NORD.nord2,
        'text-primary': NORD.nord6,
        'text-secondary': NORD.nord4,
        'text-muted': ON_DARK.muted,
      },
      // O botão primário é pintado com gray-0 e o hover dele com gray-100.
      // O Desktop recusa o tema inteiro se gray-0 e gray-550 ficarem abaixo de
      // 1.8:1, e makeColors não avisa. Por isso o 550 (nord3 clareado) é fixo.
      stops: { 0: NORD.nord8, 100: NORD.nord9, 550: '#74809a' },
    },
    roles: {
      accent: { seed: NORD.nord8, stops: { 300: ON_DARK.accent, 450: NORD.nord8, 500: NORD.nord9, 600: NORD.nord10 } },
      danger: { seed: NORD.nord11, stops: { 250: ON_DARK.danger, 450: NORD.nord11 } },
      success: { seed: NORD.nord14, stops: { 250: ON_DARK.success, 450: NORD.nord14 } },
      warning: { seed: NORD.nord13, stops: { 200: NORD.nord13, 300: NORD.nord13 } },
      pro: { seed: NORD.nord15, stops: { 300: ON_DARK.pro, 450: NORD.nord15 } },
    },
    git: {
      added: ON_DARK.added,
      removed: ON_DARK.removed,
      modified: ON_DARK.modified,
      merged: ON_DARK.merged,
      closed: ON_DARK.removed,
      conflicting: ON_DARK.conflicting,
      draft: NORD.nord4,
    },
  },
  light: {
    gray: {
      anchors: {
        'surface-0': NORD.nord5,
        'surface-1': NORD.nord6,
        'surface-2': NORD.nord6,
        'surface-3': NORD.nord6,
        'text-primary': NORD.nord0,
        'text-secondary': NORD.nord1,
        'text-muted': NORD.nord3,
      },
    },
    roles: {
      accent: { seed: NORD.nord10, stops: { 450: ON_LIGHT.accentFill, 500: ON_LIGHT.accent, 600: ON_LIGHT.accent } },
      danger: { seed: NORD.nord11, stops: { 450: NORD.nord11, 500: NORD.nord11, 600: ON_LIGHT.danger } },
      success: { seed: NORD.nord14, stops: { 450: NORD.nord14, 600: ON_LIGHT.success } },
      warning: { seed: NORD.nord13, stops: { 200: NORD.nord13, 600: ON_LIGHT.warning } },
      pro: { seed: NORD.nord15, stops: { 450: NORD.nord15, 600: ON_LIGHT.pro } },
    },
    git: {
      added: ON_LIGHT.added,
      removed: ON_LIGHT.removed,
      modified: ON_LIGHT.modified,
      merged: ON_LIGHT.merged,
      closed: ON_LIGHT.removed,
      conflicting: ON_LIGHT.conflicting,
      draft: NORD.nord3,
    },
  },
  codeTheme: { dark: 'nord' },
})

// O texto e o hover de cada botão colorido, e as dicas.
const shared = {
  'role-danger-on': INK,
  'role-danger-fill-hover': HOVER.danger,
  'role-success-fill-hover': HOVER.success,
  'role-warning-fill-hover': HOVER.warning,
  'role-pro-fill-hover': HOVER.pro,
  'role-success-on': NORD.nord0,
  'role-warning-on': NORD.nord0,
  'role-pro-on': INK,
  'role-tooltip-bg': NORD.nord0,
  'role-tooltip-fg': NORD.nord6,
} as const

export const COLORS: ThemeColors = {
  ...made,
  inputs: {
    dark: {
      ...made.inputs.dark,
      ...shared,
      'role-accent-on': NORD.nord0,
      'bg-user-message': NORD.nord2,
      'text-user-message': NORD.nord6,
    },
    light: {
      ...made.inputs.light,
      ...shared,
      'role-accent-on': NORD.nord6,
      'bg-user-message': NORD.nord4,
      'text-user-message': NORD.nord0,
    },
  },
}

export const problems = checkColors(COLORS)
