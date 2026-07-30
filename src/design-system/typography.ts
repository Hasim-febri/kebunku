export const typography = {
  fontFamily: {
    sans: [
      'system-ui',
      '-apple-system',
      'Segoe UI',
      'Roboto',
      'Helvetica Neue',
      'Arial',
      'sans-serif',
    ].join(', '),
  },
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.8125rem', { lineHeight: '1.25rem' }],
    base: ['0.875rem', { lineHeight: '1.5rem' }],
    lg: ['1rem', { lineHeight: '1.5rem' }],
    xl: ['1.125rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.25rem', { lineHeight: '1.75rem' }],
    '3xl': ['1.5rem', { lineHeight: '2rem' }],
    '4xl': ['1.875rem', { lineHeight: '2.25rem' }],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const
