export const fontFamilies = {
  display: ['"Cairo"', 'sans-serif'],
  heading: ['"Cairo"', 'sans-serif'],
  body: ['"Cairo"', 'sans-serif'],
  label: ['"Cairo"', 'sans-serif'],
  caption: ['"Cairo"', 'sans-serif'],
  overline: ['"Cairo"', 'sans-serif'],
  mono: ['"JetBrains Mono"', 'monospace'],
} as const;

export const fontSizes = {
  'display-xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.5px', fontWeight: '700' }],
  'display-xl-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '700' }],
  'display-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.25px', fontWeight: '700' }],
  'display-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '700' }],
  'display-md': ['30px', { lineHeight: '38px', letterSpacing: '0px', fontWeight: '700' }],
  'display-sm': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '700' }],
  'heading-xl': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
  'heading-lg': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
  'heading-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
  'heading-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
  'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
  'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
  'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
  'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
  'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
  'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
  caption: ['11px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
  overline: ['10px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '600' }],
  'mono-md': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }],
  'ltr-body': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
} as const;

export type FontFamilies = typeof fontFamilies;
export type FontSizes = typeof fontSizes;