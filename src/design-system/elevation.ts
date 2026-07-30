export const elevation = {
  flat: {
    boxShadow: 'none',
  },
  raised: {
    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
  },
  overlay: {
    boxShadow: '0 4px 12px 0 rgb(0 0 0 / 0.08)',
  },
  modal: {
    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },
} as const
