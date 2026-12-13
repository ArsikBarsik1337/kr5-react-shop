import { createTheme } from '@mui/material/styles';

export function createShopTheme(mode) {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      text: {
        primary: isDark ? '#e9eef6' : '#222222',
        secondary: isDark ? '#afbcd0' : '#4c596b'
      },
      background: {
        default: isDark ? '#0f141d' : '#ffffff',
        paper: isDark ? '#171f2d' : '#f1f4f8'
      },
      divider: isDark ? '#303b4e' : '#d7dee8',
      primary: {
        main: isDark ? '#a0b9dc' : '#344760',
        dark: isDark ? '#c5d8f1' : '#222e40',
        contrastText: isDark ? '#0f141d' : '#ffffff'
      },
      secondary: {
        main: isDark ? '#afbcd0' : '#4c596b'
      },
      success: {
        main: isDark ? '#a9c8ee' : '#345477'
      },
      warning: {
        main: isDark ? '#f3ba4d' : '#d97706'
      },
      error: {
        main: isDark ? '#ff8a9b' : '#b00020'
      }
    },
    shape: {
      borderRadius: 10
    },
    typography: {
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: isDark ? {
            '&.MuiButton-containedPrimary': {
              color: '#ffffff',
              backgroundColor: '#3b5376',
              '&:hover': { backgroundColor: '#2d415d' }
            }
          } : {}
        }
      },
      MuiRating: {
        styleOverrides: {
          iconFilled: { color: isDark ? '#f3ba4d' : '#966000' },
          iconEmpty: { color: isDark ? '#798aa3' : '#64748b' }
        }
      }
    }
  });
}
