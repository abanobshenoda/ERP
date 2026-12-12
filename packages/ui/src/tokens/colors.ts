export const colors = {
  primary: '#1964F1',
  'on-primary': '#FFFFFF',
  'primary-container': '#EFF6FF',
  'on-primary-container': '#1E3A8A',

  secondary: '#00B969',
  'on-secondary': '#0F172A',
  'secondary-container': '#ECFDF5',
  'on-secondary-container': '#065F46',

  accent: '#FF8C00',
  'on-accent': '#0F172A',
  'accent-container': '#FFF7ED',
  'on-accent-container': '#9A3412',

  navy: '#082348',
  'on-navy': '#FFFFFF',

  status: {
    draft: '#94A3B8',
    pending: '#FF8C00',
    approved: '#00B969',
    rejected: '#D32F2F',
    'in-progress': '#1964F1',
    completed: '#00B969',
    cancelled: '#64748B',
    'on-hold': '#F59E0B',
    quarantine: '#F59E0B',
    released: '#1964F1',
    expired: '#D32F2F',
  },

  light: {
    background: '#F8FAFC',
    'on-background': '#0F172A',
    surface: '#FFFFFF',
    'on-surface': '#0F172A',
    'surface-container': '#F1F5F9',
    'on-surface-variant': '#64748B',
    border: '#E2E8F0',
    destructive: '#D32F2F',
    'on-destructive': '#FFFFFF',
    'destructive-container': '#FEF2F2',
    'on-destructive-container': '#991B1B',
  },

  dark: {
    background: '#0F172A',
    'on-background': '#F1F5F9',
    surface: '#1E293B',
    'on-surface': '#F1F5F9',
    'surface-container': '#334155',
    'on-surface-variant': '#94A3B8',
    border: '#334155',
    destructive: '#EF5350',
    'on-destructive': '#0F172A',
    'destructive-container': '#450A0A',
    'on-destructive-container': '#FECACA',
  },
} as const;

export type ColorTokens = typeof colors;