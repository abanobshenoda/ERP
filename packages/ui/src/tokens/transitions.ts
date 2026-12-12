export const transitions = {
  duration: {
    'state-change': '100ms',
    'surface-enter': '200ms',
    'surface-exit': '150ms',
  },
  delay: {
    'state-change': '0ms',
    'surface-enter': '0ms',
    'surface-exit': '0ms',
  },
  timing: {
    'state-change': 'ease-out',
    'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
    'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
  },
} as const;

export type TransitionTokens = typeof transitions;