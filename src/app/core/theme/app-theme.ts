import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const AppTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eff6fc',
      100: '#ddecf8',
      200: '#bbd9f2',
      300: '#8ec0e9',
      400: '#55a0de',
      500: '#1c81d3',
      600: '#1670b8',
      700: '#125f9c',
      800: '#0b3454',
      900: '#08243b',
      950: '#051726',
    },
    formField: {
      borderRadius: '12px',
      paddingX: '0.875rem',
      paddingY: '0.75rem',
    },
  },
  components: {
    button: {
      root: {
        paddingY: '0.65rem',
        label: {
          fontWeight: '700',
        },
      },
    },
    dialog: {
      root: {
        borderRadius: '18px',
      },
    },
  },
});
